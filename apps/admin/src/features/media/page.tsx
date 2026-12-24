'use client';
import { Heading } from '../../components/workspace';
import { useEffect, useState } from 'react';
import { FileText } from 'lucide-react';
export default function Media() {
  const [q, setQ] = useState(''),
    [file, setFile] = useState<File>(),
    [url, setUrl] = useState(''),
    [notice, tell] = useState('');
  useEffect(() => {
    if (!file) return;
    const src = URL.createObjectURL(file);
    setUrl(src);
    return () => URL.revokeObjectURL(src);
  }, [file]);
  return (
    <>
      <Heading
        name="Media library"
        action={
          <label className="btn">
            Preview image ＋
            <input
              className="sr-only"
              type="file"
              accept="image/webp,image/jpeg,image/png"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (!f) return;
                if (!['image/jpeg', 'image/png', 'image/webp'].includes(f.type) || f.size > 5242880)
                  return tell('Select a PNG, JPEG or WebP file under 5 MB.');
                tell('');
                setFile(f);
              }}
            />
          </label>
        }
      />
      <div className="card">
        <input
          className="box"
          placeholder="Search files"
          aria-label="Search files"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <p role="status">{notice || 'Local preview only. Nothing is uploaded.'}</p>
        <div className="tiles">
          {file && url && (
            <div className="card">
              <div
                className="tile"
                style={{
                  backgroundImage: 'url(' + url + ')',
                  backgroundSize: 'contain',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat',
                }}
              />
              <h3>{file.name}</h3>
              <button onClick={() => setFile(undefined)}>Remove preview</button>
            </div>
          )}
          {[
            'Tactile logo',
            'Product guide',
            'Catalogue',
            'Licensing brief',
            'Service overview',
            'Brand handbook',
          ].map(
            (x, i) =>
              x.toLowerCase().includes(q.toLowerCase()) && (
                <div className="card" key={x}>
                  <div className="tile">
                    {i ? <FileText /> : <span className="logo" role="img" aria-label="Tactile" />}
                  </div>
                  <h3>{x}</h3>
                  <small>{i ? 'PDF · Sample' : 'WebP · 283 × 92'}</small>
                </div>
              ),
          )}
        </div>
      </div>
    </>
  );
}
