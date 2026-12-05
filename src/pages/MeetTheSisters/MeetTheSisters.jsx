import React from 'react';
import './MeetTheSisters.css';

// Banner background — swap for a dedicated group photo when available.
import heroImage from '../../assets/Sisters/sigma.png';

// Listed alphabetically by first name, from the Fall 2026 Status Form.
// Photos load automatically: save a sister's photo as src/assets/MeetTheSisters/<first-last>.jpg
// (e.g. aabha-daru.jpg, or run `npm run add-photo -- <image> "<Full Name>" [linkedin-url]`).
// Sisters without a photo show their initials.
// Add `linkedin: 'https://www.linkedin.com/in/...'` to show a LinkedIn icon next to the class name.
const sisters = [
  { name: 'Aabha Daru', major: 'IEOR, CS minor', pledgeClass: 'Sigma', linkedin: 'https://www.linkedin.com/in/aabhadaru/' },
  { name: 'Alexandra Grigore', major: 'Psychology', pledgeClass: 'Tau' },
  { name: 'Amaris Charton', major: 'Nuclear Engineering, French', pledgeClass: 'Rho', linkedin: 'https://www.linkedin.com/in/amaris-charton-577738330/' },
  { name: 'Anissa Luk', major: 'Chemical Engineering', pledgeClass: 'Tau', linkedin: 'https://www.linkedin.com/in/anissaluk/' },
  { name: 'Anna Sherman', major: 'Integrative Biology', pledgeClass: 'Rho', linkedin: 'https://www.linkedin.com/in/anna-sherman13/' },
  { name: 'Anna Sophia Koprek', major: 'Astrophysics', pledgeClass: 'Tau', linkedin: 'https://www.linkedin.com/in/anna-sophia-koprek-60a65b326/' },
  { name: 'Anna Tran', major: 'Bioengineering', pledgeClass: 'Omicron', linkedin: 'https://www.linkedin.com/in/annavtran05/' },
  { name: 'Annabelle Dorman', major: 'Cognitive Science, Psychology', pledgeClass: 'Tau', linkedin: 'https://www.linkedin.com/in/annabelle-dorman-863549374/' },
  { name: 'Anya Gupta', major: 'MCB', pledgeClass: 'Tau' },
  { name: 'Bella Langmo', major: 'Microbial Biology', pledgeClass: 'Sigma' },
  { name: 'Bhavya Anand', major: 'IEOR, Data Science', pledgeClass: 'Pi', linkedin: 'https://www.linkedin.com/in/bhavyakanand/' },
  { name: 'Brianna Williams', major: 'Civil Engineering', pledgeClass: 'Pi', linkedin: 'https://www.linkedin.com/in/brianna-williams-0260b4316/' },
  { name: 'Brinda Garg', major: 'Materials Science and Engineering, DS minor', pledgeClass: 'Omicron', linkedin: 'https://www.linkedin.com/in/brinda-garg/' },
  { name: 'Cadence Puls', major: 'Mechanical Engineering, History minor', pledgeClass: 'Xi', linkedin: 'https://www.linkedin.com/in/cadencepuls2027/' },
  { name: 'Christine Te', major: 'Molecular Environmental Biology', pledgeClass: 'Tau', linkedin: 'https://www.linkedin.com/in/christine-te-79a627283/' },
  { name: 'Darlene Vargas', major: 'Integrative Biology, Clinical & Counseling Psych minor', pledgeClass: 'Sigma', linkedin: 'https://www.linkedin.com/in/darlene-vargas-39b1593a5/' },
  { name: 'Edda Grondahl', major: 'Mechanical Engineering', pledgeClass: 'Sigma', linkedin: 'https://www.linkedin.com/in/edda-grondahl-3339b93a4/' },
  { name: 'Elena Rodriguez', major: 'Bioengineering', pledgeClass: 'Sigma' },
  { name: 'Elise Patton', major: 'Molecular Environmental Biology, GIST minor', pledgeClass: 'Tau', linkedin: 'https://www.linkedin.com/in/elisepatton/' },
  { name: 'Elizabeth Choi', major: 'Mechanical Engineering', pledgeClass: 'Pi', linkedin: 'https://www.linkedin.com/in/elizabethhchh/' },
  { name: 'Ella Separovich', major: 'Civil Engineering, DS minor', pledgeClass: 'Pi', linkedin: 'https://www.linkedin.com/in/ellaseparovich/' },
  { name: 'Emma Horne', major: 'Bioengineering', pledgeClass: 'Pi', linkedin: 'https://www.linkedin.com/in/horne-emma/' },
  { name: 'Francesca Castro', major: 'Chemical Engineering', pledgeClass: 'Tau', linkedin: 'https://www.linkedin.com/in/francesca-castro-071037395/' },
  { name: 'Hanna Johnson', major: 'Physics', pledgeClass: 'Sigma', linkedin: 'https://www.linkedin.com/in/hanna-johnson-64b4b2310/' },
  { name: 'Helena Hu', major: 'Mechanical Engineering', pledgeClass: 'Tau', linkedin: 'https://www.linkedin.com/in/helena-hu-2986582a7/' },
  { name: 'Isabella Liang', major: 'Chemistry', pledgeClass: 'Sigma', linkedin: 'https://www.linkedin.com/in/isabella-liang/' },
  { name: 'Jacqueline Garcia', major: 'Mechanical Engineering', pledgeClass: 'Rho', linkedin: 'https://www.linkedin.com/in/jacqueline-garciam/' },
  { name: 'Jennifer Tian', major: 'Applied Math and Statistics', pledgeClass: 'Pi', linkedin: 'https://www.linkedin.com/in/jennifertiann/' },
  { name: 'Jessica Brazil', major: 'Integrative Biology', pledgeClass: 'Rho', linkedin: 'https://www.linkedin.com/in/jessica-brazil-330686381/' },
  { name: 'Jill Seater', major: 'Mechanical Engineering', pledgeClass: 'Sigma', linkedin: 'https://www.linkedin.com/in/jill-seater/' },
  { name: 'Julianne Tenorio', major: 'Microbial Biology, Public Health, Asian American Studies minor', pledgeClass: 'Xi', linkedin: 'https://www.linkedin.com/in/juliannetenorio/' },
  { name: 'Kashvi Bhatia', major: 'Mechanical Engineering', pledgeClass: 'Rho', linkedin: 'https://www.linkedin.com/in/kashvi-bhatia-/' },
  { name: 'Kate Hammack', major: 'Integrative Biology, Neuroscience, Anthropology minor', pledgeClass: 'Tau', linkedin: 'https://www.linkedin.com/in/kate-hammack-a56816323/' },
  { name: 'Kathleen Le-Vu', major: 'Civil Engineering', pledgeClass: 'Tau' },
  { name: 'Katie Bradley', major: 'Physics, Applied Math minor', pledgeClass: 'Tau' },
  { name: 'Kira Hah', major: 'IEOR', pledgeClass: 'Omicron', linkedin: 'https://www.linkedin.com/in/kira-hah/' },
  { name: 'Lara Cokic', major: 'Chemical Engineering', pledgeClass: 'Pi', linkedin: 'https://www.linkedin.com/in/laracokic/' },
  { name: 'Lavanya Sharma', major: 'Physics', pledgeClass: 'Rho', linkedin: 'https://www.linkedin.com/in/lavauya/' },
  { name: 'Liz Thacker', major: 'IEOR, Economics', pledgeClass: 'Xi', linkedin: 'https://www.linkedin.com/in/elizabeth-thacker-aa81b6244/' },
  { name: 'Lucca Rodriguez-Pedraza', major: 'Energy Engineering', pledgeClass: 'Tau', linkedin: 'https://www.linkedin.com/in/lucca-rodriguez-pedraza-326b80371/' },
  { name: 'Luciana Naveda Sandoval', major: 'MCB', pledgeClass: 'Rho', linkedin: 'https://www.linkedin.com/in/luciana-naveda-sandoval/' },
  { name: 'Lucinda Pineda', major: 'Environmental Engineering Science', pledgeClass: 'Rho', linkedin: 'https://www.linkedin.com/in/lucinda-pineda-412034291/' },
  { name: 'Maddy Ren', major: 'Mechanical Engineering', pledgeClass: 'Sigma', linkedin: 'https://www.linkedin.com/in/madeleineren/' },
  { name: 'Maggie Giang', major: 'Public Health', pledgeClass: 'Sigma', linkedin: 'https://www.linkedin.com/in/maggie-giang-5a93362aa/' },
  { name: 'Mahika Behani', major: 'Environmental Engineering Science, Environmental Economics & Policy', pledgeClass: 'Omicron', linkedin: 'https://www.linkedin.com/in/mahikabehani/' },
  { name: 'Mahika Reddy', major: 'Microbial Biology', pledgeClass: 'Tau', linkedin: 'https://www.linkedin.com/in/mahika-reddy/' },
  { name: 'Melodie Cin', major: 'Mechanical Engineering', pledgeClass: 'Rho', linkedin: 'https://www.linkedin.com/in/melodiecin/' },
  { name: 'Muse Choi', major: 'Microbial Biology', pledgeClass: 'Pi', linkedin: 'https://www.linkedin.com/in/musechoi/' },
  { name: 'Natalee Wong', major: 'MCB', pledgeClass: 'Pi', linkedin: 'https://www.linkedin.com/in/natalee-wong-61ba052a6/' },
  { name: 'Natalie Kith', major: 'Integrative Biology', pledgeClass: 'Omicron', linkedin: 'https://www.linkedin.com/in/natalie-kith/' },
  { name: 'Oceana Yu', major: 'Integrative Biology', pledgeClass: 'Rho', linkedin: 'https://www.linkedin.com/in/oceanayu/' },
  { name: 'Paige Haworth', major: 'Astrophysics', pledgeClass: 'Pi', linkedin: 'https://www.linkedin.com/in/paige-haworth-9a5b222aa/' },
  { name: 'Pamela Arroyo Munoz', major: 'Mechanical Engineering', pledgeClass: 'Tau', linkedin: 'https://www.linkedin.com/in/pameeejami/' },
  { name: 'Paulina Ai', major: 'EECS', pledgeClass: 'Sigma', linkedin: 'https://www.linkedin.com/in/paulina-ai/' },
  { name: 'Pema Yu', major: 'Applied Math, Cognitive Science, Music minor', pledgeClass: 'Tau', linkedin: 'https://www.linkedin.com/in/pema-yu-b6b82537a/' },
  { name: 'Princess Abary', major: 'MCB, Business', pledgeClass: 'Rho', linkedin: 'https://www.linkedin.com/in/princessabary/' },
  { name: 'Priya Kankanala', major: 'Molecular Environmental Biology', pledgeClass: 'Sigma', linkedin: 'https://www.linkedin.com/in/priya-kankanala-341754325/' },
  { name: 'Rachel Cho', major: 'MCB', pledgeClass: 'Rho', linkedin: 'https://www.linkedin.com/in/rachelicho/' },
  { name: 'Ria Gulati', major: 'EECS', pledgeClass: 'Rho', linkedin: 'https://www.linkedin.com/in/ria-gulati-470410289/' },
  { name: 'Rituparna Ivatury', major: 'Chemistry', pledgeClass: 'Tau', linkedin: 'https://www.linkedin.com/in/rituparnaivatury/' },
  { name: 'Ryann Fineberg', major: 'Mechanical Engineering, Chemistry and PPL minors', pledgeClass: 'Tau', linkedin: 'https://www.linkedin.com/in/ryann-f-5ab76b21b/' },
  { name: 'Sam Shapiro', major: 'Civil Engineering', pledgeClass: 'Pi', linkedin: 'https://www.linkedin.com/in/samantha-shapiro-civil-engineering/' },
  { name: 'Sasha Bahdanava', major: 'Public Health, Gender & Women’s Studies minor', pledgeClass: 'Tau', linkedin: 'https://www.linkedin.com/in/sasha-bahdanava-4250583a5/' },
  { name: 'Shivani Dodamani', major: 'EECS, Design', pledgeClass: 'Sigma', linkedin: 'https://www.linkedin.com/in/sdodamani/' },
  { name: 'Sierra Perez', major: 'Materials Science and Engineering, IEOR', pledgeClass: 'Pi', linkedin: 'https://www.linkedin.com/in/sierra-perez/' },
  { name: 'Simran Dhillon', major: 'Applied Mathematics, English', pledgeClass: 'Tau', linkedin: 'https://www.linkedin.com/in/simran-dhillon-berkeley2029/' },
  { name: 'Sina Heineck', major: 'Chemical Engineering', pledgeClass: 'Rho', linkedin: 'https://www.linkedin.com/in/sina-heineck/' },
  { name: 'Sophia Bazini-Barakat', major: 'Neuroscience, Public Health minor', pledgeClass: 'Pi', linkedin: 'https://www.linkedin.com/in/sophia-bazini-barakat-071bb22a2/' },
  { name: 'Sophie Hamilton', major: 'Physics', pledgeClass: 'Sigma', linkedin: 'https://www.linkedin.com/in/sophie-hamilton-a09b50383/' },
  { name: 'Sophie Hilsabeck', major: 'Nuclear Engineering', pledgeClass: 'Mu', linkedin: 'https://www.linkedin.com/in/sophie-hilsabeck-34ba671b8/' },
  { name: 'Suraiya Silvernail', major: 'MCB', pledgeClass: 'Tau', linkedin: 'https://www.linkedin.com/in/suraiya-may-silvernail-6a463437a/' },
  { name: 'Sureena Lakhanpal', major: 'Astrophysics, French', pledgeClass: 'Pi', linkedin: 'https://www.linkedin.com/in/sureena-lakhanpal-ba42662a7/' },
  { name: 'Valentina Garcia', major: 'Nuclear Engineering', pledgeClass: 'Rho', linkedin: 'https://www.linkedin.com/in/valentina-r-garcia/' },
  { name: 'Zaara Ahmed', major: 'EECS, Business', pledgeClass: 'Pi', linkedin: 'https://www.linkedin.com/in/zaarahmed/' },
];

// Every image in src/assets/MeetTheSisters, keyed by filename (e.g. "aabha-daru").
const photoFiles = import.meta.glob('../../assets/MeetTheSisters/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
});
const photos = Object.fromEntries(
  Object.entries(photoFiles).map(([path, url]) => [path.split('/').pop().replace(/\.\w+$/, ''), url])
);

// "Elena Rodríguez Rodríguez" -> "elena-rodriguez-rodriguez"
const slugify = (name) =>
  name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const initials = (name) => {
  const parts = name.split(' ');
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

const MeetTheSisters = () => {
  return (
    <div className="meet-the-sisters-page">
      <section
        className="sisters-hero"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="sisters-hero-overlay">
          <h1 className="sisters-hero-title">Sisters</h1>
          <p className="sisters-hero-subtitle">Meet the sisters of Phi Sigma Rho</p>
        </div>
      </section>

      <section className="sisters-directory">
        {sisters.map((sister) => {
          const photo = photos[slugify(sister.name)];
          return (
          <div key={sister.name} className="sister-card">
            <div className="sister-photo">
              {photo ? (
                <img src={photo} alt={sister.name} loading="lazy" />
              ) : (
                <span className="sister-photo-placeholder">{initials(sister.name)}</span>
              )}
            </div>
            <h3 className="sister-name">{sister.name}</h3>
            <p className="sister-detail">{sister.major}</p>
            <p className="sister-detail sister-class-row">
              {sister.pledgeClass}
              {sister.linkedin && (
                <a
                  className="sister-linkedin"
                  href={sister.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${sister.name} on LinkedIn`}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
                  </svg>
                </a>
              )}
            </p>
          </div>
          );
        })}
      </section>
    </div>
  );
};

export default MeetTheSisters;
