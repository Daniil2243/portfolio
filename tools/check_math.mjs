import {TASKS} from '../en/projects/apps/math-trainer/bank.js';
import {checkAnswer} from '../en/projects/apps/math-trainer/engine.js';
import assert from 'node:assert/strict';
for(const t of TASKS){
 const a=t.answer;
 const v=a.kind==='yesno'?[t.id==='2023-2'?'no':'yes']:a.kind==='number'?[String(a.target)]:a.kind==='expressions'?a.values:a.alternatives[0].flat().map(String);
 assert.equal(checkAnswer(t,v).status,'correct',t.id);
 assert.notEqual(checkAnswer(t,v.map(()=>'' )).status,'correct',t.id+' empty');
 for(const h of t.hints)if(h.quiz)assert.equal(checkAnswer({answer:h.quiz},[String(h.quiz.target)]).status,'correct');
}
assert.equal(checkAnswer(TASKS[0],['150']).status,'wrong');
assert.equal(checkAnswer(TASKS[0],['window.alert(1)']).status,'invalid');
console.log('19 task answers, 19 empty inputs, hint quizzes, and invalid input verified.');
