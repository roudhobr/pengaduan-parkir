export async function GET() {
  return Response.json({
    message: "API laporan berhasil",
    data: [1, 2, 3]
  });
}