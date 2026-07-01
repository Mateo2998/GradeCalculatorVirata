let mode = 'calculate';

document.getElementById('gradeForm').addEventListener('submit', function(e) {
 e.preventDefault();

 if (mode === 'reset') {
 resetForm();
 return;
 }

 const name = document.getElementById('name').value.trim();
 const enable = parseFloat(document.getElementById('enable').value);
 const classpart = parseFloat(document.getElementById('classpart').value);
 const summative = parseFloat(document.getElementById('summative').value);

 const fields = [
   { value: enable, max: 50, label: 'Enabling Assessment' },
   { value: classpart, max: 20, label: 'Class Participation' },
   { value: summative, max: 30, label: 'Summative Assessment' }
 ];
 let i = 0;
 let errorMessage = '';
 while (i < fields.length) {
   const field = fields[i];
   if (isNaN(field.value) || field.value < 0 || field.value > field.max) {
     errorMessage = `${field.label} must be a number between 0 and ${field.max}.`;
     break;
   }
   i++;
 }

 if (!name || errorMessage) {
   alert(errorMessage || 'Please enter your full name.');
   return;
 }

 const totalGrade = enable + classpart + summative;
 let category, message, color;

 // switch-case: classify grade
 switch (true) {
 case totalGrade >= 98:
 category = 'Dean List Worthy'; color = '#5de264';
 message = 'You are 4.00.';
 break;
 case totalGrade >= 95 && totalGrade <= 97:
 category = 'Dean List Worthy'; color = '#5de264';
 message = 'You are 3.75.';
 break;
 case totalGrade >= 92 && totalGrade <= 94:
 category = 'Dean List Worthy'; color = '#5de264';
 message = 'You are 3.50.';
 break;
 case totalGrade >= 89 && totalGrade <= 91:
 category = 'Dean List Worthy'; color = '#5de264';
 message = 'You are 3.25.';
 break;
 case totalGrade >= 86 && totalGrade <= 88:
 category = 'Dean List Worthy'; color = '#5de264';
 message = 'You are 3.00.';
 break;
 case totalGrade >= 83 && totalGrade <= 85:
 category = 'Dean List Worthy'; color = '#5de264';
 message = 'You are 2.75.';
 break;
 case totalGrade >= 80 && totalGrade <= 82:
 category = 'Dean List Worthy'; color = '#5de264';
 message = 'You are 2.50.';
 break;
 case totalGrade >= 77 && totalGrade <= 79:
 category = 'No Dean List'; color = '#ddc24a';
 message = 'You are 2.25.';
 break;
 case totalGrade >= 74 && totalGrade <= 76:
 category = 'No Dean List'; color = '#ddc24a';
 message = 'You are 2.00.';
 break;
 case totalGrade >= 71 && totalGrade <= 73:
 category = 'No Dean List'; color = '#ddc24a';
 message = 'You are 1.75.';
 break;
 case totalGrade >= 68 && totalGrade <= 70:
 category = 'No Dean List'; color = '#ddc24a';
 message = 'You are 1.50.';
 break;
 case totalGrade >= 64 && totalGrade <= 67:
 category = 'No Dean List'; color = '#ddc24a';
 message = 'You are 1.25.';
 break;
 case totalGrade >= 60 && totalGrade <= 63:
 category = 'No Dean List'; color = '#ddc24a';
 message = 'You are 1.00.';
 break;
 default:
 category = 'Failed'; color = '#EC7063';
 message = 'You are 0.00.';
 }

 showResult(name, totalGrade, category, message, color);
 document.getElementById("gradeText").innerHTML = `Your Grade: ${totalGrade}`;
 recordSubmission({name, enable, classpart, summative, totalgrade: totalGrade, category});

 lockInputs(true);
 document.getElementById('actionBtn').textContent = 'Compute Another Grade';
 mode = 'reset';
});

function showResult(name, totalGrade, category, message, color) {
 const resultCard = document.getElementById('resultCard');
 resultCard.style.backgroundColor = color;
 resultCard.innerHTML = `
 <p>${name}, your Grade is ${totalGrade} (${category})</p>
 <p>${message}</p>
 `;
 resultCard.classList.remove('hidden');
}

function resetForm() {
 document.getElementById('gradeForm').reset();
 document.getElementById('resultCard').classList.add('hidden');
 document.getElementById('resultCard').innerHTML = '';
 document.getElementById('gradeText').innerHTML = 'Your Grade:';
 lockInputs(false);
 document.getElementById('actionBtn').textContent = 'Calculate my grade';
 mode = 'calculate';
 document.getElementById('name').focus();
}

function lockInputs(disabled) {
 document.getElementById('name').disabled = disabled;
 document.getElementById('enable').disabled = disabled;
 document.getElementById('classpart').disabled = disabled;
 document.getElementById('summative').disabled = disabled;
}

function recordSubmission(record) {
 fetch('https://script.google.com/macros/s/AKfycbyP_YS7ILRKdeWe_joPI6zsPJuh2rHpqz4aLzObeihbvFppJapLC4dc7GFO1XjZwjnq/exec', {
 method: 'POST',
 body: JSON.stringify(record)
 }).catch(err => console.error('Could not record submission:', err));
}