const getEnv = (key: string, required = true) => {
  const value = process.env[key];
  if (!value && required) {
    throw new Error(`Variável de ambiente obrigatória ausente: ${key}`);
  }
  return value;
};

export const env = {
  supabaseUrl: getEnv("NEXT_PUBLIC_SUPABASE_URL"),
  supabaseAnonKey: getEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY"),
  supabaseServiceKey: getEnv("SUPABASE_SERVICE_ROLE_KEY"),
  devAdminEmail: process.env.DEV_ADMIN_EMAIL,
  devAdminSecret: process.env.DEV_ADMIN_SECRET,
  devAdminEnabled: process.env.DEV_ADMIN_ENABLED === "true",
  twilioAccountSid: process.env.TWILIO_ACCOUNT_SID,
  twilioAuthToken: process.env.TWILIO_AUTH_TOKEN,
  twilioWhatsAppFrom: process.env.TWILIO_WHATSAPP_FROM
};
