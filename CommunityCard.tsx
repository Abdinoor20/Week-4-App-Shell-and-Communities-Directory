import { Link } from 'react-router-dom';
import type { Community } from '../types/community';
import { getCommunityId } from '../types/community';

interface CommunityCardProps {
  community: Community;
}

export default function CommunityCard({ community }: CommunityCardProps) {
  const id = getCommunityId(community);

  return (
    <article className="community-card">
      <div className="community-card__content">
        <div className="community-card__meta">
          {community.type && <span className="tag">{community.type}</span>}
        </div>
        <h2>{community.name}</h2>
        <p>{community.description || 'No description has been added yet.'}</p>
      </div>
      <Link className="text-link" to={`/communities/${encodeURIComponent(id)}`}>
        View community <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}
