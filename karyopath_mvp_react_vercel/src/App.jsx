import { useMemo, useState } from "react"
import Screen from "./components/Screen.jsx"
import Button from "./components/Button.jsx"

const FIELDS = ["Product","Data","Design","Finance","Software Development","I'm not sure yet"]
const HOURS = ["3–4 hours","5–7 hours","8–10 hours","10+ hours"]
const BUDGET = ["₦0","₦1,000–₦3,000","₦3,000–₅,000","₦5,000+"]
const LEARN = ["Short videos","Reading & practice","With community support","Mix of everything"]
const GOAL4 = ["Build a study routine","Gain clarity","Prepare for internship","Complete a course/project"]
const REMIND = ["Morning","Afternoon","Evening","No reminders for now"]

export default function App(){
  const [step, setStep] = useState(0)
  const [profile, setProfile] = useState({
    name:"", contact:"",
    stage:"", field:"", fieldDepth:"",
    hours:"", budget:"", style:"", goal:"", reminder:""
  })
  const [weekTasks, setWeekTasks] = useState([])
  const [streak, setStreak] = useState(1)

  const next = ()=> setStep(s=>s+1)
  const prev = ()=> setStep(s=>Math.max(0,s-1))

  const roadmap = useMemo(()=>{
    const field = profile.field || "your chosen path"
    const weeks = [
      {title:"Week 1 → Foundations & Orientation", note:`Set up tools, learn basics of ${field}. Light, doable tasks.`},
      {title:"Week 2 → Skill intro + first micro-task", note:"One tiny lesson + 10–15 min practice to lock it in."},
      {title:"Week 3 → Guided practice + checkpoint", note:"Apply learning on a small guided exercise; quick self-review."},
      {title:"Week 4 → Mini project", note:"Create something small you can show a mentor or friend."},
    ]
    return weeks
  }, [profile.field])

  function addTask(t){
    setWeekTasks(prev => {
      const exists = prev.includes(t)
      if(exists) return prev.filter(x=>x!==t)
      if(prev.length>=4 && !exists) return prev // cap at 4
      return [...prev, t]
    })
  }

  function startJourney(){
    setStep(11) // dashboard
  }

  const suggestedTasks = useMemo(()=>{
    const base = [
      "Watch a 3–5 min intro video",
      "Bookmark your roadmap & set reminder time",
      "Write your one-sentence “why this path”",
      "Add two study time slots to your week",
      "Do a 10–15 min micro-practice"
    ]
    const fieldTask = profile.field === "Finance"
      ? "Build a simple 3-row budget in Excel"
      : profile.field === "Data"
      ? "Create a tiny chart from a spreadsheet"
      : profile.field === "Design"
      ? "Recreate a simple mobile card layout"
      : profile.field === "Product"
      ? "Draft a 3-line problem statement"
      : profile.field === "Software Development"
      ? "Write a 10-line program printing your name"
      : "Skim 2 roles and note what excites you"
    return [...base, fieldTask]
  }, [profile.field])

  return (
    <div>
      {step===0 && (
        <Screen title="Clarity → Structure → Consistent Progress" subtitle="Let’s design your learning journey, one small step at a time.">
          <Button onClick={next}>Get Started</Button>
        </Screen>
      )}

      {step===1 && (
        <Screen>
          <div className="kp-card mb-3">
            <h2 className="font-bold mb-1">You don’t have to figure your career out alone.</h2>
            <p className="text-slate-300">We’ll help you choose a direction that makes sense for you.</p>
          </div>
          <div className="kp-card mb-3">
            <h2 className="font-bold mb-1">Learn without feeling overwhelmed.</h2>
            <p className="text-slate-300">Get a simple roadmap and weekly action steps you can actually follow.</p>
          </div>
          <div className="kp-card">
            <h2 className="font-bold mb-1">Stay consistent. Even on your busy days.</h2>
            <p className="text-slate-300">Daily reminders + small wins build real growth.</p>
          </div>
          <div className="mt-3 flex gap-2">
            <Button onClick={prev} className="bg-slate-700">Back</Button>
            <Button onClick={next}>Continue</Button>
          </div>
        </Screen>
      )}

      {step===2 && (
        <Screen title="Quick Setup" subtitle="Light account details to personalize your experience.">
          <div className="grid gap-3">
            <label className="text-sm text-slate-300">Name
              <input className="mt-1 w-full rounded-xl border border-white/20 bg-white/10 px-3 py-2 outline-none" placeholder="Your full name" value={profile.name} onChange={e=>setProfile(p=>({...p,name:e.target.value}))} />
            </label>
            <label className="text-sm text-slate-300">Email or Phone
              <input className="mt-1 w-full rounded-xl border border-white/20 bg-white/10 px-3 py-2 outline-none" placeholder="example@email.com / 080..." value={profile.contact} onChange={e=>setProfile(p=>({...p,contact:e.target.value}))} />
            </label>
          </div>
          <div className="mt-3 flex gap-2">
            <Button onClick={prev} className="bg-slate-700">Back</Button>
            <Button onClick={()=> setStep(3)}>Proceed to Setup</Button>
          </div>
        </Screen>
      )}

      {step===3 && (
        <Screen title="Let’s personalize your path" subtitle="Answer a few quick questions (under 2 minutes).">
          <div className="grid gap-3">
            <fieldset className="kp-card">
              <legend className="font-semibold">1) Where are you right now?</legend>
              <div className="grid gap-2 mt-2">
                {["Exploring","Just starting","Some experience","Switching fields"].map(opt=> (
                  <label key={opt} className="flex items-center gap-2">
                    <input type="radio" name="stage" onChange={()=>setProfile(p=>({...p,stage:opt}))} checked={profile.stage===opt}/>
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="kp-card">
              <legend className="font-semibold">2) Which field are you leaning toward?</legend>
              <div className="grid gap-2 mt-2">
                {FIELDS.map(opt=> (
                  <label key={opt} className="flex items-center gap-2">
                    <input type="radio" name="field" onChange={()=>setProfile(p=>({...p,field:opt}))} checked={profile.field===opt}/>
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            {profile.field && profile.field !== "I'm not sure yet" && (
              <fieldset className="kp-card">
                <legend className="font-semibold">2B) Your starting point in this field</legend>
                <p className="text-slate-300 text-sm">Pick what feels most like you (no pressure).</p>
                <div className="grid gap-2 mt-2">
                  {[
                    "I haven’t started yet",
                    "I’ve watched/learned a bit but haven’t practiced",
                    "I’ve tried small tasks or exercises",
                    "I’ve worked on a project or internship"
                  ].map(opt=> (
                    <label key={opt} className="flex items-center gap-2">
                      <input type="radio" name="fieldDepth" onChange={()=>setProfile(p=>({...p,fieldDepth:opt}))} checked={profile.fieldDepth===opt}/>
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            )}

            <fieldset className="kp-card">
              <legend className="font-semibold">3) How many hours weekly can you learn?</legend>
              <div className="grid gap-2 mt-2">
                {HOURS.map(opt=> (
                  <label key={opt} className="flex items-center gap-2">
                    <input type="radio" name="hours" onChange={()=>setProfile(p=>({...p,hours:opt}))} checked={profile.hours===opt}/>
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="kp-card">
              <legend className="font-semibold">4) Monthly learning budget</legend>
              <div className="grid gap-2 mt-2">
                {BUDGET.map(opt=> (
                  <label key={opt} className="flex items-center gap-2">
                    <input type="radio" name="budget" onChange={()=>setProfile(p=>({...p,budget:opt}))} checked={profile.budget===opt}/>
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="kp-card">
              <legend className="font-semibold">5) How do you learn best?</legend>
              <div className="grid gap-2 mt-2">
                {LEARN.map(opt=> (
                  <label key={opt} className="flex items-center gap-2">
                    <input type="radio" name="style" onChange={()=>setProfile(p=>({...p,style:opt}))} checked={profile.style===opt}/>
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="kp-card">
              <legend className="font-semibold">6) What’s your goal for the next 4 weeks?</legend>
              <div className="grid gap-2 mt-2">
                {GOAL4.map(opt=> (
                  <label key={opt} className="flex items-center gap-2">
                    <input type="radio" name="goal" onChange={()=>setProfile(p=>({...p,goal:opt}))} checked={profile.goal===opt}/>
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="kp-card">
              <legend className="font-semibold">7) When should reminders check in?</legend>
              <div className="grid gap-2 mt-2">
                {REMIND.map(opt=> (
                  <label key={opt} className="flex items-center gap-2">
                    <input type="radio" name="remind" onChange={()=>setProfile(p=>({...p,reminder:opt}))} checked={profile.reminder===opt}/>
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            </fieldset>

          </div>

          <div className="mt-3 flex gap-2">
            <Button onClick={prev} className="bg-slate-700">Back</Button>
            <Button onClick={()=> setStep(4)}>See Summary</Button>
          </div>
        </Screen>
      )}

      {step===4 and (
        <Screen title={`Got it${profile.name ? ", "+profile.name : ""}!`} subtitle={`You're exploring ${profile.field or "a path"}, can study ${profile.hours or "weekly"}, reminders: ${profile.reminder or "—"}.`}>
          <div className="kp-card">
            <p className="text-slate-300 text-sm">We’ll build your roadmap based on your time, budget and goals.</p>
          </div>
          <div className="mt-3 flex gap-2">
            <Button onClick={prev} className="bg-slate-700">Back</Button>
            <Button onClick={()=> setStep(5)}>Generate My Roadmap</Button>
          </div>
        </Screen>
      )}
