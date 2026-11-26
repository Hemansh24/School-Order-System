import { distinctEndUsers, type EndUser } from "./end-user-type";
import type { CreateOrderInput } from "./validation/orders";
import type { ExecutiveIdentity } from "./executive-eligibility";

export function applyExecutiveToSelectedSchools(
  assignments: NonNullable<CreateOrderInput["schoolExecutives"]>,
  schools: EndUser[],
  executive: ExecutiveIdentity & { incumbentCode: string; name: string }
) {
  const selected = distinctEndUsers(schools);
  const selectedCodes = new Set(selected.map(school => school.schoolCode));
  return [
    ...assignments.filter(assignment => !selectedCodes.has(assignment.schoolCode)),
    ...selected.map(school => ({
      schoolCode: school.schoolCode,
      incumbentCode: executive.incumbentCode,
      ...(executive.executiveSource ? { executiveSource: executive.executiveSource, booksellerExecutiveId: executive.booksellerExecutiveId, christianIncumbentId: executive.christianIncumbentId } : {}),
      name: executive.name,
      updateDefault: true
    }))
  ];
}
