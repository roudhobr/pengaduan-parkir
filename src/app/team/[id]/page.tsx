import team from "@/data/team.json";

type Team = {
  id: string;
  name: string;
  role: string;
};

export async function generateStaticParams() {
  return [
    { id: "1" },
    { id: "2" }
  ];
}

export default function TeamDetail({ params }: { params: { id: string } }) {

  // DEBUG biar aman
  const data = team as Team[];

  const member = data.find((t) => t.id === params.id);

  // HANDLE ERROR (biar ga blank hitam)
  if (!member) {
    return (
      <div className="container py-5 text-center">
        <h1>Data Tidak Ditemukan</h1>
        <p>ID: {params.id}</p>
      </div>
    );
  }

  return (
    <div className="container py-5 text-center">
      <h1 className="fw-bold">{member.name}</h1>
      <p className="text-muted">{member.role}</p>
    </div>
  );
}