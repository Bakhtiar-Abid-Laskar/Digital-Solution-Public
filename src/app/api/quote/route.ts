import { handleFormSubmission } from "@/lib/form-handler";
import { sendQuoteEmail } from "@/lib/mail";
import { quoteSchema } from "@/lib/validators";

export async function POST(request: Request) {
  return handleFormSubmission({
    request,
    routeKey: "quote",
    schema: quoteSchema,
    sendEmail: sendQuoteEmail,
  });
}
