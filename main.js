// Participation Activity 2
function compute_rank() {
    let math_score = Number(document.getElementById('math_score').value); 
    if (math_score > 94-100)
        window.alert('Gold')
    else if (math_score > 94-90)
        window.alert('Silver')
    else if (math_score > 90-85)
        window.alert('Bronze')
    else (math_score > 85-70)
        window.alert('Merit')
}
