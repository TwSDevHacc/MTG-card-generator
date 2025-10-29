const fs = require('fs');

//console.log("hello world!");

const randomRegex = /\(([^)]+)\)/g;
const searchRegex = /\{([^}]+)\}/g;
//const matches = input.match(regex);

function replaceFormat(input, depth = 0) {

    if(depth > 10) {
        return input;
    }

    fs.readFile('presets.json', 'utf-8', (err, data) => {

        if(err) {
            console.log("error reading file");
            return;
        }

        const jsonData = JSON.parse(data);

        const rMa = input.match(randomRegex);
        const sMa = input.match(searchRegex);
        const rMatches = input.match(/\(([^)]+)\)/g)?.map((match) => match.replace(/\(|\)/g, "")) ?? []; //random selections without ()
        const sMatches = input.match(/\{([^}]+)\}/g)?.map((match) => match.replace(/\{|}/g, "")) ?? []; //search selections without {}
        //console.log(rMatches + sMatches);
        var rReplacements = []; //array for replacements
        var sReplacements = []; //array for replacements

        if(rMatches.length == 0 && sMatches.length == 0) {
            return input;
        }

        //generate random result for ()
        for (var i=0; i<rMatches.length; i++) {
                var selected = rMatches[i];
                var sArray = selected.split(/,(?!,)/); //split the string

                var random = sArray[Math.floor(Math.random() * sArray.length)]; //select random item
                rReplacements.push(random); //add replacement to array
        }

        //generate random result for {}
        for (var i=0; i<sMatches.length; i++) {
                var selected = sMatches[i];
                //console.log(selected + " selected");
                
                var random = jsonData[selected][Math.floor(Math.random() * jsonData[selected].length)]; //select random item
                sReplacements.push(random); //add replacement to array
        }

        //replace random effects ()
        for(var i=0; i<rReplacements.length; i++) {
            input = input.replace(rMa[i], rReplacements[i]);
        }
        //replace search effects {}
        for(var i=0; i<sReplacements.length; i++) {
            input = input.replace(sMa[i], sReplacements[i]);
        }


        // randomize another effect (if you do.....)
        var randomNumber = Math.floor(Math.random() * 4) + 1;
        if(randomNumber == 2) {
            input = input + ". if you do, " + jsonData["effectBase"][Math.floor(Math.random() * jsonData["effectBase"].length)];
        }
        //this prints the ability, not the function at the end for some reason
        return replaceFormat(input, depth + 1);
    });

    const rMatches = input.match(/\(([^)]+)\)/g)?.map((match) => match.replace(/\(|\)/g, "")) ?? [];
    const sMatches = input.match(/\{([^}]+)\}/g)?.map((match) => match.replace(/\{|}/g, "")) ?? [];
    //console.log(rMatches + sMatches);

    if(sMatches.length == 0 && rMatches.length == 0) {
        console.log(input);
        return input;
    }
}

fs.readFile('presets.json', 'utf-8', (err, data) => {
    jsonData = JSON.parse(data);
    //console.log(jsonData["triggerBase"])

    var triggerBase = jsonData["triggerBase"][Math.floor(Math.random() * jsonData["triggerBase"].length)];
    var effectBase = jsonData["effectBase"][Math.floor(Math.random() * jsonData["effectBase"].length)];
    var keywords = "";
    var randomNumber = Math.floor(Math.random() * 2) +1;

    while(randomNumber = 1) {
        rKeyword = jsonData["keywords"][Math.floor(Math.random() * jsonData["keywords"].length)];
        randomNumber = Math.floor(Math.random() * 2) +1;
        if(randomNumber == 2) {
            break;
        }
        keywords = keywords + rKeyword + "; ";
        //console.log(keywords + " keywords");
    }

    replaceFormat(keywords + "\n" + triggerBase + ", " + effectBase); //ability

})