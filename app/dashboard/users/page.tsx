import { PageHeader } from "@/components/layout/page-header";
import { Card } from "@/components/ui/card";
import { members } from "@/lib/sample-data";

export default function UsersPage() {
  return (
    <>
      <PageHeader title="Users" note="Sample data. Search, sorting and pagination arrive in Phase 6." />
      <Card className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="text-muted"><tr><th className="pb-3">Name</th><th className="pb-3">Role</th></tr></thead>
          <tbody>
            {members.map((member) => (
              <tr key={member.name} className="border-t border-border"><td className="py-3">{member.name}</td><td>{member.role}</td></tr>
            ))}
          </tbody>
        </table>
      </Card>
    </>
  );
}
