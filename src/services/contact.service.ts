export interface ContactPayload {
  name: string;
  email: string;
  message: string;
}

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const contactService = {
  async sendMessage(payload: ContactPayload) {
    await delay(500);

    return {
      status: 'success' as const,
      message: `Merci ${payload.name}, votre email est prêt à être envoyé.`,
      receivedAt: new Date().toISOString(),
    };
  },
};
