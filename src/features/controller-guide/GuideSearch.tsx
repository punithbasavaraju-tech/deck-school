import { useId, useState } from 'react';
import { type GuideEntry, searchGuide } from '../../content/controlGuide';
import { EntryButton } from './EntryButton';
import styles from './GuideSearch.module.css';

export function GuideSearch({ onChoose }: { onChoose: (entry: GuideEntry) => void }) {
  const inputId = useId();
  const [query, setQuery] = useState('');
  const wanted = query.trim();
  const matches = wanted ? searchGuide(wanted) : [];

  function choose(entry: GuideEntry) {
    setQuery('');
    onChoose(entry);
  }

  return (
    <search className={styles.search}>
      <label htmlFor={inputId}>Search by name or by what you want to do</label>
      <input
        id={inputId}
        type="search"
        autoComplete="off"
        placeholder="For example: bass, headphones, hot cue"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
        }}
        onKeyDown={(event) => {
          if (event.key === 'Enter' && matches[0]) choose(matches[0]);
        }}
      />
      <p role="status">
        {wanted &&
          (matches.length === 0
            ? `Nothing matches "${wanted}". Try one shorter word.`
            : `${String(matches.length)} ${matches.length === 1 ? 'control' : 'controls'}`)}
      </p>
      {matches.length > 0 && (
        <ul>
          {matches.map((entry) => (
            <li key={entry.id}>
              <EntryButton entry={entry} onChoose={choose} />
            </li>
          ))}
        </ul>
      )}
    </search>
  );
}
