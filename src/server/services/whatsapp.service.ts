import { env } from "@/lib/env";
import { logger } from "@/lib/logger";

export interface SendTemplateParams {
  toPhoneE164: string;
  templateName: string;
  variables: string[];
  restaurantPhoneId?: string | null;
}

export interface SendTemplateResult {
  providerMessageId: string;
}

export interface WhatsAppProvider {
  sendTemplate(params: SendTemplateParams): Promise<SendTemplateResult>;
}

class MockWhatsAppProvider implements WhatsAppProvider {
  async sendTemplate(params: SendTemplateParams): Promise<SendTemplateResult> {
    const providerMessageId = `mock_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    logger.info(
      {
        provider: "mock",
        templateName: params.templateName,
        variablesCount: params.variables.length,
        providerMessageId,
      },
      "Dispatched mock WhatsApp template",
    );
    return { providerMessageId };
  }
}

class MetaCloudWhatsAppProvider implements WhatsAppProvider {
  async sendTemplate(params: SendTemplateParams): Promise<SendTemplateResult> {
    const phoneNumberId = params.restaurantPhoneId || env.WHATSAPP_PHONE_NUMBER_ID;
    const accessToken = env.WHATSAPP_ACCESS_TOKEN;

    if (!phoneNumberId || !accessToken) {
      throw new Error("Meta WhatsApp credentials are not configured");
    }

    const res = await fetch(`https://graph.facebook.com/v21.0/${phoneNumberId}/messages`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: params.toPhoneE164.replace("+", ""),
        type: "template",
        template: {
          name: params.templateName,
          language: { code: "en" },
          components: [
            {
              type: "body",
              parameters: params.variables.map((text) => ({ type: "text", text })),
            },
          ],
        },
      }),
    });

    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`Meta WhatsApp API failed (${res.status}): ${errorText}`);
    }

    const data = (await res.json()) as { messages?: Array<{ id: string }> };
    const providerMessageId = data.messages?.[0]?.id;
    if (!providerMessageId) {
      throw new Error("Meta WhatsApp API response missing message id");
    }

    return { providerMessageId };
  }
}

export function getWhatsAppProvider(): WhatsAppProvider {
  return env.WHATSAPP_PROVIDER === "meta"
    ? new MetaCloudWhatsAppProvider()
    : new MockWhatsAppProvider();
}
