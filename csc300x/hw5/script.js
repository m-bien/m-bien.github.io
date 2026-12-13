let repos = document.getElementById('repos');
let input = document.getElementById('input');
let searchButton = document.getElementById('search');

// enter github user
searchButton.addEventListener('click', gitHubRepos)

// fetch repos
async function gitHubRepos() {
    try {
        let user = input.value;
        repos.innerHTML = '<p>Loading...</p>';

        // fetching info
        const getRepos = await fetch(`https://api.github.com/users/${user}/repos`);
        if (!getRepos.ok) throw new Error('User not found');
        const repoData = await getRepos.json();

        for (let element of repoData) {
            const getCommits = await fetch(`https://api.github.com/repos/${user}/${element.name}/commits`);
            const commitData = await getCommits.json();
            element.commitCount = commitData.length;
        }
        repoDetails(repoData);   
    }

    // error handling
    catch (err) {
        console.log(err, 'Error fetching data');
        repos.innerHTML = '<p>Error fetching data</p>';
    }
}

// print repo details
const repoDetails = (repoData) => {
    const output = repoData.map((element) => {
        return `<div class='box'>

        <i class="fa-brands fa-github fa-xl"></i>
        <div><a href="${element.html_url}" target="_blank"><h3>${element.name}</h3></a></div>
        <div> ${element.description}</div>
        <p>\n\n</p>
        <div> Commits: <b>${element.commitCount}</b></div>
        <div> Updated: <b>${new Date(element.updated_at).toLocaleDateString()}</b></div>
        <div> Created: <b>${new Date(element.created_at).toLocaleDateString()}</b></div> 
        <div> Language: <b>${element.language}</b></div>
        <div> Stars: <b>${element.stargazers_count}</b></div>
        </div>`
    })
    repos.innerHTML = output.join('');
}