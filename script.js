function calculate() {
    marks();
}

function marks() {

    const math = Number(document.getElementById("math").value);
    const english = Number(document.getElementById("english").value);
    const tamil = Number(document.getElementById("tamil").value);
    const science = Number(document.getElementById("science").value);
    const social = Number(document.getElementById("social").value);

    // Validation
    if (
        math > 100 || math < 0 ||
        english > 100 || english < 0 ||
        tamil > 100 || tamil < 0 ||
        science > 100 || science < 0 ||
        social > 100 || social < 0
    ) {
        alert("Invalid inputs. Marks must be between 0 and 100.");
        return;
    }

    const total = math + english + tamil + science + social;

    average(total);
}

function average(total) {
    const avg = total / 5;
    showGrade(avg);
}

function showGrade(avg) {

    if (avg >= 90) {
        alert("Your Grade is A+! Wonderful Congratulations");
    }
    else if (avg >= 80) {
        alert("Your Grade is A! Keep it up Congratulations");
    }
    else if (avg >= 70) {
        alert("Your Grade is B! Work Hard Congratulations");
    }
    else if (avg >= 60) {
        alert("Your Grade is C! Keep Pushing Congratulations");
    }
    else if (avg >= 50) {
        alert("Your Grade is D! Must Work Hard Congratulations");
    }
    else{
           alert("Your Grade is F! Try Hard");      
    }
}