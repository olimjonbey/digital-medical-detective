import {getAdmin,authUser,response,parse} from "./_shared.js";
export async function handler(event){try{const a=getAdmin(),u=await authUser(event),{code,questionId,choice,timeout}=parse(event),db=a.database();const root=`rooms/${code}`,pub=(await db.ref(`${root}/public`).get()).val(),p=(await db.ref(`${root}/participants/${u.uid}`).get()).val();if(!p)throw new Error("Ishtirokchi topilmadi.");if(!pub||pub.status!=="running"||pub.activeQuestion!==questionId)throw new Error("Savol hozir faol emas.");const q=(await db.ref(`${root}/private/questions/${questionId}`).get()).val();if(!q)throw new Error("Savol topilmadi.");const answerRef=db.ref(`${root}/answers/${u.uid}/${questionId}`);const lock=await answerRef.transaction(v=>v===null?{choice:timeout?null:choice,at:a.database.ServerValue.TIMESTAMP,timeout:!!timeout}:undefined);if(!lock.committed)throw new Error("Bu savolga javob allaqachon yuborilgan.");const correct=!timeout&&Number(choice)===q.correctIndex;const boardRef=db.ref(`${root}/leaderboard/${u.uid}`);await boardRef.transaction(v=>{if(!v)return v;v.score=Number(v.score||0)+(correct?q.points:0);v.correct=Number(v.correct||0)+(correct?1:0);v.wrong=Number(v.wrong||0)+(!correct?1:0);return v;});
// Advance globally only after every participant has submitted an answer or timed out.
const [participantsSnap,answersSnap]=await Promise.all([
 db.ref(`${root}/participants`).get(),
 db.ref(`${root}/answers`).get()
]);
const participants=participantsSnap.val()||{},allAnswers=answersSnap.val()||{};
const participantIds=Object.keys(participants);
const everyoneAnswered=participantIds.length>0&&participantIds.every(uid=>!!(allAnswers[uid]&&allAnswers[uid][questionId]));
if(everyoneAnswered){
 const match=/^s([1-5])q([1-5])$/.exec(questionId);
 if(match){
  const stage=Number(match[1]),number=Number(match[2]);
  const next=number<5?`s${stage}q${number+1}`:stage<5?`s${stage+1}q1`:null;
  const latest=(await db.ref(`${root}/public`).get()).val();
  if(latest&&latest.status==="running"&&latest.activeQuestion===questionId){
   if(next)await db.ref(`${root}/public`).update({stage:next.match(/^s(\d+)/)?Number(next.match(/^s(\d+)/)[1]):stage,activeQuestion:next,questionOpenedAt:a.database.ServerValue.TIMESTAMP});
   else await db.ref(`${root}/public`).update({status:"finished",activeQuestion:null});
  }
 }
}
return response(200,{correct,explanation:q.explanation,points:correct?q.points:0,advanced:everyoneAnswered});}catch(e){return response(400,{error:e.message});}}
