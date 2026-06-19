const emailServiceId = process.env.NEXT_PUBLIC_EMAIL_SERVICE_ID;
const emailPublicKey = process.env.NEXT_PUBLIC_EMAIL_PUBLIC_KEY;
const emailTemplateId = process.env.NEXT_PUBLIC_EMAIL_TEMPLATE_ID;
const googleScriptUrl = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT;

const constants = {
  emailServiceId,
  emailPublicKey,
  emailTemplateId,
  googleScriptUrl,
};

export default constants;
