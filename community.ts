export interface Community {
  _id?: string;
  id?: string | number;
  name: string;
  description: string;
  type?: string;
  slug?: string;
  createdAt?: string;
}

export function getCommunityId(community: Community): string {
  return String(community._id ?? community.id ?? community.slug ?? '');
}
