import { Link, Route, Routes } from 'react-router';
import { SmeArea } from './routes/sme';
import { InstitutionArea } from './routes/institution';
import { AdminArea } from './routes/admin';

function Home() {
  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="text-3xl font-semibold">ONL Fundora</h1>
      <p className="mt-2 text-neutral-600">Development build. Role-based areas:</p>
      <ul className="mt-4 list-disc pl-6">
        <li>
          <Link className="underline" to="/sme">
            SME portal
          </Link>
        </li>
        <li>
          <Link className="underline" to="/institution">
            Funding institution portal
          </Link>
        </li>
        <li>
          <Link className="underline" to="/admin">
            Fundora 4.0
          </Link>
        </li>
      </ul>
    </main>
  );
}

export function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/sme/*" element={<SmeArea />} />
      <Route path="/institution/*" element={<InstitutionArea />} />
      <Route path="/admin/*" element={<AdminArea />} />
    </Routes>
  );
}
