import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendRSVPConfirmation(
    toEmail: string,
    userName: string,
    eventTitle: string,
    eventDate: string,
    eventLocation: string,
    
) {
    await resend.emails.send({
        from: "Evently <onboarding@resend.dev>",
        to: toEmail,
        subject: `You're confirmed for ${eventTitle}`,
        html: `
      <h2>Hey ${userName}, you're in!</h2>
      <p>Your RSVP for <strong>${eventTitle}</strong> is confirmed.</p>
      <p>Date: ${new Date(eventDate).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</p>
      <p>Location: ${eventLocation}</p>
      <br/>
      <p>See you there!</p>
    `,
  });
}