import Organization from "../models/organization.model.js";

export const createOrganizationService = async (data) => {
  console.log(data, "---------data");
  const existingOrganization = await Organization.findOne({
    where: { name: data?.name, slug: data?.slug },
    attributes: ["name", "slug"],
  });

  if (existingOrganization) {
    const error = new Error("Organization is already exits");
    error.statuscode = 400;
    throw error;
  }

  const body = {
    name: data?.name,
    slug: data?.slug,
    description: data?.description,
    ownerId: data?.ownerId,
  };

  const newOrganization = await Organization.create(body);

  return newOrganization;
};
