type ExperienceRole = {
  designation: string;
  start: string;
  startDate: string;
  end: string | null;
  endDate: string | null;
};

type OrganizationExperience = {
  organization: string;
  roles: readonly ExperienceRole[];
};

const experiences: readonly OrganizationExperience[] = [
  {
    organization: "IEEE Computer Society SEU Student Branch Chapter",
    roles: [
      { designation: "Wing Member, Technical Activities", start: "May 2026", startDate: "2026-05", end: null, endDate: null }
    ]
  },
  {
    organization: "Southeast University Photography & Visual Art's Forum",
    roles: [
      { designation: "Sub Executive - Campaign Visual Specialist", start: "Mar 2026", startDate: "2026-03", end: null, endDate: null }
    ]
  },
  {
    organization: "Southeast University",
    roles: [
      { designation: "Award Nominator - SEU Ambassador Award Program", start: "Jul 2025", startDate: "2025-07", end: "Jan 2026", endDate: "2026-01" }
    ]
  },
  {
    organization: "Southeast Computer Club",
    roles: [
      { designation: "Team Lead at IT & Infrastructure", start: "Apr 2025", startDate: "2025-04", end: "Jan 2026", endDate: "2026-01" },
      { designation: "Sub Executive", start: "Apr 2025", startDate: "2025-04", end: "Jan 2026", endDate: "2026-01" },
      { designation: "Assistant Head of IT", start: "Jan 2024", startDate: "2024-01", end: "Apr 2025", endDate: "2025-04" },
      { designation: "General Member", start: "Mar 2023", startDate: "2023-03", end: "Nov 2024", endDate: "2024-11" }
    ]
  },
  {
    organization: "Bangladesh National Cadet Corps | BNCC",
    roles: [
      { designation: "Cadet Corporal", start: "Mar 2020", startDate: "2020-03", end: "Jun 2022", endDate: "2022-06" }
    ]
  },
  {
    organization: "MUBC Film & Photography Club",
    roles: [
      { designation: "General Member", start: "Apr 2018", startDate: "2018-04", end: "Mar 2020", endDate: "2020-03" }
    ]
  }
];

const createTime = (label: string, dateTime: string): HTMLTimeElement => {
  const time = document.createElement("time");
  time.dateTime = dateTime;
  time.textContent = label;
  return time;
};

const createRoleEntry = (role: ExperienceRole): HTMLElement => {
  const entry = document.createElement("div");
  entry.className = `experience-role-entry${role.end === null ? " is-current" : ""}`;

  const designation = document.createElement("h5");
  designation.className = "experience-role";
  designation.textContent = role.designation;

  const period = document.createElement("p");
  period.className = "experience-period";
  period.append(createTime(role.start, role.startDate));

  const separator = document.createElement("span");
  separator.className = "experience-period-separator";
  separator.setAttribute("aria-hidden", "true");
  separator.textContent = "–";
  period.append(separator);
  if (role.end && role.endDate) {
    period.append(createTime(role.end, role.endDate));
  } else {
    const present = document.createElement("span");
    present.textContent = "Present";
    period.append(present);
  }

  entry.append(designation, period);
  return entry;
};

export const renderExperienceTimeline = (): void => {
  const timeline = document.querySelector<HTMLOListElement>("[data-experience-timeline]");
  if (!timeline) {
    return;
  }

  experiences.forEach(({ organization, roles }) => {
    const isCurrent = roles.some((role) => role.end === null);
    const item = document.createElement("li");
    item.className = `experience-item reveal${isCurrent ? " is-current" : ""}`;

    const card = document.createElement("article");
    card.className = `experience-card${isCurrent ? " is-current" : ""}`;

    const organizationLabel = document.createElement("p");
    organizationLabel.className = "experience-organization-label";
    organizationLabel.textContent = "Organization";

    const organizationName = document.createElement("h4");
    organizationName.className = "experience-organization";
    organizationName.textContent = organization;

    const roleList = document.createElement("div");
    roleList.className = "experience-roles";
    roleList.setAttribute("aria-label", `${organization} roles`);
    roles.forEach((role) => roleList.append(createRoleEntry(role)));

    card.append(organizationLabel, organizationName, roleList);
    item.append(card);
    timeline.append(item);
  });
};
