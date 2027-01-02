from email.message import EmailMessage
from smtplib import SMTP, SMTP_SSL

from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, ConfigDict, EmailStr, Field, model_validator
from pydantic_settings import BaseSettings, SettingsConfigDict

SMTP_EXAMPLE_VALUES = {
    "smtp.example.com",
    "your-smtp-username",
    "your-smtp-password",
    "website@example.com",
}


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    cors_origins: str = "http://localhost:5173"
    smtp_host: str = ""
    smtp_port: int = 587
    smtp_username: str = ""
    smtp_password: str = ""
    smtp_sender: str = ""
    contact_recipient: str = "fzmtexdirection@gmail.com"
    smtp_use_ssl: bool = False


settings = Settings()
app = FastAPI(title="FZMTEX+ Contact API", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[origin.strip() for origin in settings.cors_origins.split(",") if origin.strip()],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


class ContactRequest(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    name: str = Field(min_length=1, max_length=120)
    company: str = Field(default="", max_length=160)
    email: EmailStr
    phone: str = Field(default="", max_length=40)
    service: str = Field(default="", max_length=120)
    project: str = Field(default="", max_length=2000)
    message: str = Field(default="", max_length=3000)
    website: str = Field(default="", max_length=160)

    @model_validator(mode="after")
    def require_enquiry_details(self) -> "ContactRequest":
        if not self.website and not (self.project or self.message):
            raise ValueError("A project description or message is required.")
        return self


@app.get("/api/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


def deliver(enquiry: ContactRequest) -> None:
    smtp_values = (
        settings.smtp_host,
        settings.smtp_sender,
        settings.smtp_username,
        settings.smtp_password,
    )
    if not all(smtp_values) or any(
        value.casefold() in SMTP_EXAMPLE_VALUES for value in smtp_values
    ):
        raise HTTPException(status_code=503, detail="The enquiry service is not configured yet.")
    message = EmailMessage()
    message["Subject"] = f"Website enquiry from {enquiry.name}"
    message["From"] = settings.smtp_sender
    message["To"] = settings.contact_recipient
    message["Reply-To"] = str(enquiry.email)
    message.set_content(
        "\n".join(
            (
                f"Name: {enquiry.name}",
                f"Company: {enquiry.company or 'Not provided'}",
                f"Email: {enquiry.email}",
                f"Phone: {enquiry.phone or 'Not provided'}",
                f"Service: {enquiry.service or 'Not specified'}",
                f"Project: {enquiry.project or 'Not provided'}",
                f"Message: {enquiry.message or 'Not provided'}",
            )
        )
    )
    client_type = SMTP_SSL if settings.smtp_use_ssl else SMTP
    try:
        with client_type(settings.smtp_host, settings.smtp_port, timeout=15) as smtp:
            if not settings.smtp_use_ssl:
                smtp.starttls()
            smtp.login(settings.smtp_username, settings.smtp_password)
            smtp.send_message(message)
    except Exception as error:
        raise HTTPException(status_code=502, detail="The enquiry could not be delivered.") from error


@app.post("/api/contact", status_code=status.HTTP_202_ACCEPTED)
def submit_contact(enquiry: ContactRequest) -> dict[str, str]:
    if enquiry.website:
        return {"status": "accepted"}
    deliver(enquiry)
    return {"status": "accepted"}
