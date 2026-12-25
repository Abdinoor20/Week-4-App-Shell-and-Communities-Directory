import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getCommunity } from '../services/communitiesApi';
import type { Community } from '../types/community';

export default function CommunityPage() {
  const { id = '' } = useParams<{ id: string }>();
  const [community, setCommunity] = useState<Community | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    getCommunity(id)
      .then((data) => { if (active) setCommunity(data); })
      .catch((err: unknown) => {
        if (active) setError(err instanceof Error ? err.message : 'Unable to load this community.');
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id]);

  if (loading) return <p className="status-message">Loading community...</p>;
  if (error) {
    return (
      <section className="empty-state" role="alert">
        <h1>Unable to open community</h1>
        <p>{error}</p>
        <Link className="text-link" to="/communities">Back to communities</Link>
      </section>
    );
  }
  if (!community) return null;

  return (
    <article className="community-detail">
      <Link className="back-link" to="/communities">← All communities</Link>
      {community.type && <span className="tag">{community.type}</span>}
      <h1>{community.name}</h1>
      <p className="lead">{community.description || 'No description has been added yet.'}</p>
      {community.createdAt && (
        <p className="muted">Created {new Date(community.createdAt).toLocaleDateString()}</p>
      )}
    </article>
  );
}
