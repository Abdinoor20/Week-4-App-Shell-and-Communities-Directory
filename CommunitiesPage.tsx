import { FormEvent, useEffect, useState } from 'react';
import CommunityCard from '../components/CommunityCard';
import { getCommunities } from '../services/communitiesApi';
import type { Community } from '../types/community';

export default function CommunitiesPage() {
  const [search, setSearch] = useState('');
  const [submittedSearch, setSubmittedSearch] = useState('');
  const [communities, setCommunities] = useState<Community[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    getCommunities(submittedSearch)
      .then((data) => {
        if (active) setCommunities(data);
      })
      .catch((err: unknown) => {
        if (active) setError(err instanceof Error ? err.message : 'Unable to load communities.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, [submittedSearch]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmittedSearch(search.trim());
  }

  return (
    <section>
      <div className="page-heading">
        <p className="eyebrow">DISCOVER YOUR PEOPLE</p>
        <h1>Explore communities</h1>
        <p className="lead">Find a community, connect with people and grow together.</p>
      </div>

      <form className="search-form" onSubmit={handleSubmit} role="search">
        <label className="sr-only" htmlFor="community-search">Search communities</label>
        <input
          id="community-search"
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by community name..."
        />
        <button type="submit">Search</button>
        {submittedSearch && (
          <button
            type="button"
            className="button-secondary"
            onClick={() => { setSearch(''); setSubmittedSearch(''); }}
          >
            Clear
          </button>
        )}
      </form>

      <div className="results-heading">
        <h2>Communities</h2>
        {!loading && !error && <span>{communities.length} found</span>}
      </div>

      {loading && <p className="status-message">Loading communities...</p>}
      {error && <p className="status-message error" role="alert">{error}</p>}
      {!loading && !error && communities.length === 0 && (
        <div className="empty-state">
          <h3>No communities found</h3>
          <p>Try another search, or check back when more communities are available.</p>
        </div>
      )}
      {!loading && !error && communities.length > 0 && (
        <div className="community-grid">
          {communities.map((community, index) => (
            <CommunityCard
              key={community._id ?? community.id ?? community.slug ?? `${community.name}-${index}`}
              community={community}
            />
          ))}
        </div>
      )}
    </section>
  );
}
