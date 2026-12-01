import { eliminarDocumento } from "@/lib/documents";

export async function DELETE(_request: Request, ctx: RouteContext<"/api/documents/[id]">) {
  const { id } = await ctx.params;
  const documentId = Number(id);
  if (!Number.isSafeInteger(documentId) || documentId <= 0) {
    return Response.json({ error: "Id no válido." }, { status: 400 });
  }

  try {
    const deleted = await eliminarDocumento(documentId);
    if (!deleted) return Response.json({ error: "Documento no encontrado." }, { status: 404 });
    return Response.json({ ok: true });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "No se pudo eliminar el documento. Revisa la consola del servidor." }, { status: 500 });
  }
}
