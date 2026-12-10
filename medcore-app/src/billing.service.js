import { supabase, getActiveSession } from "./supabase.client.js";

export const MEDCORE_PLANS = Object.freeze({
  monthly: {
    id: "monthly",
    name: "Mensual",
    priceMxn: 350,
    daysAdded: 30,
    currency: "MXN",
    description: "Acceso mensual al portal de Anatomía I, clases y simuladores.",
  },
  partial: {
    id: "partial",
    name: "Parcial",
    priceMxn: 400,
    daysAdded: 50,
    currency: "MXN",
    description: "Cobertura extendida de 50 días para bloque de parciales.",
  },
  semester: {
    id: "semester",
    name: "Semestral",
    priceMxn: 1000,
    daysAdded: 180,
    currency: "MXN",
    description: "Pase semestral completo de 180 días con todos los recursos.",
  },
});

export function getPlanById(planId) {
  return MEDCORE_PLANS[planId] ?? null;
}

export function listPlans() {
  return Object.values(MEDCORE_PLANS);
}

/**
 * Registers a payment intent or transfer/receipt submission for the signed-in student.
 * Status starts as 'pending_verification' until approved by an admin (Lucio / Silguero).
 */
export async function createPaymentOrder({
  planId,
  paymentMethod = "transfer",
  referenceCode = "",
  receiptUrl = "",
  notes = "",
}) {
  const plan = getPlanById(planId);
  if (!plan) {
    throw new Error(`Invalid plan selected: ${planId}`);
  }

  const session = await getActiveSession();
  if (!session?.user) {
    throw new Error("You must be signed in to register a payment.");
  }

  const payload = {
    user_id: session.user.id,
    user_email: session.user.email,
    plan_id: plan.id,
    plan_name: plan.name,
    amount_mxn: plan.priceMxn,
    currency: plan.currency,
    days_to_add: plan.daysAdded,
    payment_method: paymentMethod,
    reference_code: referenceCode.trim() || null,
    receipt_url: receiptUrl.trim() || null,
    notes: notes.trim() || null,
    status: "pending_verification",
  };

  const { data, error } = await supabase
    .from("billing_orders")
    .insert(payload)
    .select()
    .single();

  if (error) {
    throw new Error(`Could not register payment order: ${error.message}`);
  }

  return data;
}

/**
 * Fetches payment history for the currently signed-in user.
 */
export async function getMyPaymentOrders() {
  const session = await getActiveSession();
  if (!session?.user) {
    return [];
  }

  const { data, error } = await supabase
    .from("billing_orders")
    .select("*")
    .eq("user_id", session.user.id)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(`Could not fetch payment history: ${error.message}`);
  }

  return data ?? [];
}