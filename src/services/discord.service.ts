import axios from "axios";

export const sendDiscordNotification = async ({
  title,
  message,
  url,
}: {
  title: string;
  message: string;
  url?: string;
}) => {
  try {
    await axios.post(process.env.DISCORD_WEBHOOK_URL!, {
      content: ` **${title}**\n${message}\n${url || ""}`,
    });
  } catch (error) {
    console.error(" Discord notification failed:", error);
  }
};
