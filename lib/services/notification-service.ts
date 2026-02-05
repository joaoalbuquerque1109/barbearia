import { createSupabaseServerClient } from "@/lib/supabase/server";

type NotificationInput = {
  userId: string;
  type: string;
  title: string;
  message: string;
  metadata?: Record<string, unknown>;
};

export async function createNotification(input: NotificationInput) {
  const supabase = createSupabaseServerClient();
  const { error } = await supabase.from("notifications").insert({
    user_id: input.userId,
    type: input.type,
    title: input.title,
    message: input.message,
    metadata: input.metadata ?? {}
  });

  if (error) throw new Error(error.message);
}

export async function markNotificationAsRead(id: string, userId: string) {
  const supabase = createSupabaseServerClient();
  const { error } = await supabase
    .from("notifications")
    .update({ read_at: new Date().toISOString() })
    .eq("id", id)
    .eq("user_id", userId);

  if (error) throw new Error(error.message);
}
