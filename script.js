function addActivity() {
    let type = document.getElementById('type').value;
    let calories = document.getElementById('calories').value;
    
    if(type && calories) {
        let li = document.createElement('li');
        li.textContent = `${type} - ${calories} kcal`;
        document.getElementById('activityList').appendChild(li);
        
        // Clear inputs
        document.getElementById('type').value = '';
        document.getElementById('calories').value = '';
    }
}