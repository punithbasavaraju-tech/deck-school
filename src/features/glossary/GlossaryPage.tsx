import { useId, useState } from 'react';
import { PageHeader } from '../../components/ui/PageHeader';
import { GLOSSARY } from '../../content/glossary';
import styles from './GlossaryPage.module.css';

export function GlossaryPage() {
  const inputId = useId();
  const [query, setQuery] = useState('');
  const wanted = query.trim().toLowerCase();
  const matches = GLOSSARY.filter(({ term, meaning }) =>
    `${term} ${meaning}`.toLowerCase().includes(wanted),
  );
  return (
    <>
      <PageHeader title="Glossary" intro="DJ words in plain language." />
      <div className={styles.search}>
        <label htmlFor={inputId}>Search the glossary</label>
        <input
          id={inputId}
          type="search"
          autoComplete="off"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
          }}
        />
        <p role="status">
          {matches.length === 0
            ? `No words match "${query.trim()}". Try a shorter word.`
            : `${String(matches.length)} ${matches.length === 1 ? 'word' : 'words'}`}
        </p>
      </div>
      <dl className={styles.terms}>
        {matches.map(({ id, term, meaning }) => (
          <div key={id}>
            <dt>{term}</dt>
            <dd>{meaning}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
