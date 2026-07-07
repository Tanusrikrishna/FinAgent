import { useEffect, useState } from 'react';
import {
  Mail,
  Briefcase,
  Globe,
  Coins,
  ShieldAlert,
  CalendarDays,
  Pencil,
  X,
  User,
  Wallet,
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import Card from '../../components/card';
import InputField from '../../components/inputfield';
import SelectField from '../../components/selectfield';
import PrimaryButton from '../../components/primarybutton';
import { getCurrentUser, updateCurrentUser } from '../../services/authservice';
import { getOnboardingProfile, getSummary, updateOnboardingSection } from '../../services/financeservice';
import { formatCurrency, CURRENCIES, formatDate } from '../../utils/formatters';
import './profile.css';

const FALLBACK_USER = { name: 'Jordan Lee', email: 'jordan@example.com' };
const FALLBACK_ONBOARDING = {
  profile: { age: '29', occupation: 'Software engineer', country: 'India', currency: 'INR' },
  risk: { level: 'Medium' },
};
const RISK_LEVELS = ['Low', 'Medium', 'High'];

function initials(name) {
  return (name || 'FA')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}
function investmentStyle(riskLevel) {

  if (riskLevel === "High") {

    return "Aggressive growth";

  }


  if (riskLevel === "Low") {

    return "Capital protection";

  }


  return "Balanced growth";

}



function planningMode(experience) {

  if (experience === "Advanced") {

    return "Advanced wealth planning";

  }


  if (experience === "Intermediate") {

    return "Smart wealth building";

  }


  return "Long term wealth";

}

function Profile() {
  const [user, setUser] = useState(null);
  const [onboarding, setOnboarding] = useState(null);
  const [summary, setSummary] = useState(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {

    getOnboardingProfile()
      .then((data) => {

        console.log("PROFILE RESPONSE", data);


        setOnboarding(data);


        setUser({

          name: data.profile.full_name,

          email: data.profile.email

        });


      })
      .catch((err) => {

        console.log(err);

      });


  }, []);
  if (!user || !onboarding) return null;

  const { profile = {}, risk = {} } = onboarding;

  function startEditing() {

    setForm({

      name: user.name || '',

      email: user.email || '',

      age: profile.age || '',

      occupation: profile.occupation || '',

      monthly_income: profile.monthly_income || '',

      salary_day: profile.salary_day || '',

      country: profile.country || '',

      currency: profile.currency || 'INR',

      riskLevel: risk.level || 'Medium',

      financial_experience:
        profile.financial_experience || 'Beginner'

    });


    setEditing(true);

  }

  function updateField(key) {
    return (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    try {

      const updatedUser = updateCurrentUser({
        name: form.name,
        email: form.email
      });


      const updatedProfile = await updateOnboardingSection(
        'profile',
        {

          age: form.age,

          occupation: form.occupation,

          monthly_income: form.monthly_income,

          salary_day: form.salary_day,

          country: form.country,

          currency: form.currency,

          risk_level: form.riskLevel,

          financial_experience: form.financial_experience

        }
      );


      setUser(updatedUser);


      setOnboarding({

        profile: {

          age: updatedProfile.profile.age,

          occupation: updatedProfile.profile.occupation,

          country: updatedProfile.profile.country,

          currency: updatedProfile.profile.currency,

          monthly_income: updatedProfile.profile.monthly_income,

          salary_day: updatedProfile.profile.salary_day,

          financial_experience: updatedProfile.profile.financial_experience,

          created_at: updatedProfile.profile.created_at,

          updated_at: updatedProfile.profile.updated_at

        },

        risk: {

          level: updatedProfile.profile.risk_level

        }

      });


      setEditing(false);


    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="profile">
      <div className="profile__header">
        <div>
          <h1>Profile</h1>
          <p>Your account details and financial setup, in one place.</p>
        </div>
        {!editing && (
          <button type="button" className="profile__edit-btn" onClick={startEditing}>
            <Pencil size={14} /> Edit profile
          </button>
        )}
      </div>

      {editing ? (
        <form onSubmit={handleSave}>
          <Card title="Edit profile" className="profile__edit-card">
            <div className="profile__edit-grid">
              <InputField label="Full name" value={form.name} onChange={updateField('name')} />
              <InputField label="Email address" type="email" value={form.email} onChange={updateField('email')} />
              <InputField label="Age" type="number" value={form.age} onChange={updateField('age')} />
              <InputField label="Occupation" value={form.occupation} onChange={updateField('occupation')} />
              <InputField label="Country" value={form.country} onChange={updateField('country')} />
              <SelectField
                label="Currency"
                value={form.currency}
                onChange={updateField('currency')}
                options={CURRENCIES}
              />
              <InputField
                label="Monthly Income"
                type="number"
                value={form.monthly_income}
                onChange={updateField('monthly_income')}
              />

              <InputField
                label="Salary Day"
                type="number"
                value={form.salary_day}
                onChange={updateField('salary_day')}
              />

              <SelectField
                label="Financial Experience"
                value={form.financial_experience}
                onChange={updateField('financial_experience')}
                options={[
                  "Beginner",
                  "Intermediate",
                  "Advanced"
                ]}
              />
            </div>

            <div className="profile__risk-picker">
              <span className="profile__risk-picker-label">Risk profile</span>
              <div className="profile__risk-options">
                {RISK_LEVELS.map((level) => (
                  <button
                    key={level}
                    type="button"
                    className={`profile__risk-pill ${form.riskLevel === level ? 'profile__risk-pill--active' : ''}`}
                    onClick={() => setForm((f) => ({ ...f, riskLevel: level }))}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            <div className="profile__edit-actions">
              <PrimaryButton variant="ghost" type="button" onClick={() => setEditing(false)}>
                <X size={15} /> Cancel
              </PrimaryButton>
              <PrimaryButton type="submit" loading={saving}>
                Save changes
              </PrimaryButton>
            </div>
          </Card>
        </form>
      ) : (

        <div className="profile__view">


          {/* TOP USER CARD */}

          <Card className="profile__hero">

            <div className="profile__avatar">
              {initials(user.name)}
            </div>


            <div className="profile__hero-info">

              <h2>{user.name}</h2>

              <p>
                <Mail size={15} />
                {user.email}
              </p>


              <span className="profile__badge">

                <ShieldAlert size={14} />

                {risk.level || "Medium"} risk investor

              </span>


            </div>


            <div className="profile__dates">


              <div>

                <CalendarDays size={22} />

                <span>Member since</span>

                <strong>{formatDate(profile.created_at)}</strong>

              </div>


              <div>

                <ShieldCheck size={22} />

                <span>Last updated</span>

                <strong>{formatDate(profile.updated_at)}</strong>

              </div>


            </div>


          </Card>




          {/* PERSONAL INFORMATION */}


          <Card title="Personal information">


            <div className="profile__info-grid">


              <div>
                <span>Full name</span>
                <strong>{user.name}</strong>
              </div>


              <div>
                <span>Age</span>
                <strong>{profile.age}</strong>
              </div>


              <div>
                <span>Occupation</span>
                <strong>{profile.occupation}</strong>
              </div>


              <div>
                <span>Country</span>
                <strong>{profile.country}</strong>
              </div>


              <div>
                <span>Currency</span>
                <strong>{profile.currency}</strong>
              </div>


            </div>


          </Card>





          {/* FINANCIAL PROFILE */}


          <Card title="Financial profile">


            <div className="profile__info-grid">


              <div>

                <span>Monthly income</span>

                <strong>
                  {formatCurrency(profile.monthly_income)}
                </strong>

              </div>


              <div>

                <span>Salary day</span>

                <strong>
                  {profile.salary_day}th every month
                </strong>

              </div>


              <div>

                <span>Financial experience</span>

                <strong>
                  {profile.financial_experience}
                </strong>

              </div>


              <div>

                <span>Risk level</span>

                <strong className="gold-text">
                  {risk.level}
                </strong>

              </div>


            </div>


          </Card>




          {/* AI PROFILE */}


          <Card title="AI coach preferences">


            <div className="profile__info-grid">


              <div>

                <span>Investment style</span>

                <strong>
                  {investmentStyle(risk.level)}
                </strong>

              </div>


              <div>

                <span>Planning mode</span>

                <strong>
                  {planningMode(profile.financial_experience)}
                </strong>

              </div>


              <div>

                <span>Recommendations</span>

                <strong>
                  Personalized
                </strong>

              </div>


            </div>


          </Card>



        </div>

      )}


    </div>
  );
}

export default Profile;
