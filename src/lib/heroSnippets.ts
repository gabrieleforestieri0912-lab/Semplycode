/**
 * File di codice mostrati sullo sfondo della hero.
 * Sono funzioni complete e corrette (salvo il bug voluto in `media.py`),
 * una per linguaggio. Righe ≤ 41 caratteri: i pannelli sono larghi ~320 px.
 * Indentazione con spazi; il Go usa 2 spazi al posto del tab per lo stesso motivo.
 */

export type HeroLang = 'ts' | 'py' | 'go' | 'rust' | 'sql' | 'java' | 'php' | 'cs';

export type HeroSnippet = {
  file: string;
  lang: HeroLang;
  code: string;
  /** Un problema evidenziato come in un editor: ondina rossa + nota. */
  issue?: { line: number; match: string; note: { it: string; en: string } };
};

export const HERO_SNIPPETS: HeroSnippet[] = [
  {
    file: 'useDebounce.ts',
    lang: 'ts',
    code: `export function useDebounce<T>(v: T) {
  const [out, setOut] = useState(v);
  useEffect(() => {
    const t = setTimeout(setOut, 300, v);
    return () => clearTimeout(t);
  }, [v]);
  return out;
}`,
  },
  {
    file: 'media.py',
    lang: 'py',
    code: `from statistics import mean

def media_voti(studenti):
    voti = [s["voto"] for s in studenti]
    return round(mean(voti), 1)`,
    issue: {
      line: 5,
      match: 'mean(voti)',
      note: {
        it: 'lista vuota: StatisticsError',
        en: 'empty list: StatisticsError',
      },
    },
  },
  {
    file: 'report.sql',
    lang: 'sql',
    code: `SELECT u.email, COUNT(n.id) AS note
FROM users u
LEFT JOIN notes n ON n.user_id = u.email
WHERE u.plan = 'pro'
GROUP BY u.email
ORDER BY note DESC
LIMIT 10;`,
  },
  {
    file: 'port.rs',
    lang: 'rust',
    code: `fn parse_port(s: &str) -> Option<u16> {
    let n: u32 = s.trim().parse().ok()?;
    if n == 0 || n > 65535 {
        return None;
    }
    Some(n as u16)
}`,
  },
  {
    file: 'fetch.go',
    lang: 'go',
    code: `func fetchAll(urls []string) []int {
  out := make([]int, len(urls))
  var wg sync.WaitGroup
  for i, u := range urls {
    wg.Add(1)
    go func() {
      defer wg.Done()
      out[i] = status(u)
    }()
  }
  wg.Wait()
  return out
}`,
  },
  {
    file: 'Carrello.java',
    lang: 'java',
    code: `record Item(String nome, double prezzo) {}

double totale(List<Item> carrello) {
  return carrello.stream()
      .mapToDouble(Item::prezzo)
      .sum();
}`,
  },
  {
    file: 'slug.php',
    lang: 'php',
    code: `function slug(string $testo): string
{
    $s = strtolower(trim($testo));
    $s = preg_replace('/\\W+/', '-', $s);
    return trim($s, '-');
}`,
  },
  {
    file: 'Retry.cs',
    lang: 'cs',
    code: `async Task<T> Retry<T>(Func<Task<T>> op)
{
    for (var i = 1; ; i++)
    {
        try { return await op(); }
        catch when (i < 3)
        {
            await Task.Delay(200 * i);
        }
    }
}`,
  },
];
