export default {
  title: process.env.SITE_TITLE || "luggtag",
  formspree: process.env.FORMSPREE_ENDPOINT || "",
  thanks: process.env.THANKS_MARKDOWN || "# Thank you!\n\nYour message was sent. I will be in touch soon.",
  content: process.env.PAGE_MARKDOWN || "# Hello\n\nSet the `PAGE_MARKDOWN` environment variable to change this page.",
};
