import { cookies } from "next/headers"
import { serverPatch, resolveWorkspaceId } from "@/lib/server-fetch"

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ sessionId: string }> }
) {
  const cookieStore = await cookies()
  const token = cookieStore.get("wa_access")?.value
  if (!token) return Response.json({ message: "Unauthorized" }, { status: 401 })

  const { sessionId } = await params

  let body: {
    random_delay_min_ms?: number
    random_delay_max_ms?: number
    auto_read_on_receive?: boolean
    receive_enabled?: boolean
    ignore_chat_types?: string[]
    ignore_message_types?: string[]
  }
  try {
    body = await request.json()
  } catch {
    return Response.json({ message: "Invalid request body" }, { status: 400 })
  }

  const { workspaceId, wsError } = await resolveWorkspaceId(token)
  if (!workspaceId) return wsError!

  const { data, status } = await serverPatch(
    `/workspaces/${workspaceId}/proxy/api/sessions/${sessionId}/config`,
    token,
    body
  )
  return Response.json(data ?? { message: "Upstream error" }, { status })
}
