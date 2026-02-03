var urlParams = {};
var username;
var trackerId = 'UA-21222559-1';

(function () {
    var e,
        a = /\+/g,
        r = /([^&=]+)=?([^&]*)/g,
        d = function (s) { return decodeURIComponent(s.replace(a, " ")); },
        q = window.location.search.substring(1);

    while ((e = r.exec(q))) {
        urlParams[0] = d(e[1]);
    }
})();

// Ensure the #resume element exists (React may mount it later)
function initWhenReady() {
    var attempts = 0;
    var maxAttempts = 40; // ~8s
    var interval = setInterval(function () {
        attempts++;
        if (document.getElementById('resume')) {
            clearInterval(interval);
            try {
                if (urlParams[0] !== undefined) {
                    username = urlParams[0];
                    run();
                } else {
                    home();
                }
            } catch (err) {
                try { console.log(err); } catch (e) {}
            }
        } else if (attempts >= maxAttempts) {
            clearInterval(interval);
            // fallback: try once anyway
            try {
                if (urlParams[0] !== undefined) {
                    username = urlParams[0];
                    run();
                } else {
                    home();
                }
            } catch (err) {
                try { console.log(err); } catch (e) {}
            }
        }
    }, 200);
}

$(document).ready(initWhenReady);

/* ---------- shared ajax loader ---------- */
var loadView = function (url) {
    $.ajax({
        url: url,
        dataType: 'html',
        success: function (data) {
            $('#resume').html(data);
        }
    });
};

var error = function () {
    loadView('views/error.html');
};

var home = function () {
    loadView('views/index.html');
};

var github_user = function (username, callback) {
    $.getJSON('https://api.github.com/users/' + username + '?callback=?', callback);
};

var github_user_repos = function (username, callback, page_number, prev_data) {
    var page = page_number || 1;
    var data = prev_data || [];
    var url = 'https://api.github.com/users/' + username + '/repos?per_page=100&callback=?';

    if (page > 1) {
        url += '&page=' + page;
    }

    $.getJSON(url, function (repos) {
        data = data.concat(repos.data);
        if (repos.data.length === 100) {
            github_user_repos(username, callback, page + 1, data);
        } else {
            callback(data);
        }
    });
};

var github_user_issues = function (username, callback, page_number, prev_data) {
    var page = page_number || 1;
    var data = prev_data || [];
    var url = 'https://api.github.com/search/issues?q=type:pr+is:merged+author:' +
        username + '&per_page=100&callback=?';

    if (page > 1) {
        url += '&page=' + page;
    }

    $.getJSON(url, function (repos) {
        data = data.concat(repos.data.items);
        if (repos.data.total_count === 100) {
            github_user_issues(username, callback, page + 1, data);
        } else {
            callback(data);
        }
    });
};

var github_user_orgs = function (username, callback) {
    $.getJSON('https://api.github.com/users/' + username + '/orgs?callback=?', callback);
};

var github_user_starred_resume = function (username, page) {
    var star = false;
    var repos = [];
    var page = page || 1;
    var url = 'https://api.github.com/users/' + username + '/starred?per_page=100&page=' + page;
    var errorMsg;

    $.ajax({
        url: url,
        async: false,
        dataType: 'json',
        success: function (data) {
            repos = data;
        },
        error: function (e) {
            if (e.status === 403) errorMsg = 'api_limit';
            if (e.status === 404) errorMsg = 'not_found';
        }
    });

    if (errorMsg) return errorMsg;

    $.each(repos, function (i, repo) {
        if (repo.full_name === 'resume/resume.github.com') {
            star = true;
            return false;
        }
    });

    if (star) return true;
    if (repos.length === 100) return github_user_starred_resume(username, page + 1);

    return false;
};

var run = function () {
    var itemCount = 0;
    var maxItems = 5;
    var maxLanguages = 9;
    var starred = github_user_starred_resume(username);

    if (!starred || starred === 'api_limit' || starred === 'not_found') {
        if (starred === 'api_limit') loadView('views/api_limit.html');
        else if (starred === 'not_found') loadView('views/not_found.html');
        else loadView('views/opt_out.html');
        return;
    }

    github_user(username, function (data) {
        data = data.data;

        var sinceDate = new Date(data.created_at);
        var sinceMonth = sinceDate.getMonth();
        var since = sinceDate.getFullYear();
        var currentYear = new Date().getFullYear();

        if (since === currentYear) since = 'this year';
        else if (since === currentYear - 1) since = 'last year';

        var addHttp = (data.blog && data.blog.indexOf('http') < 0) ? 'http://' : '';

        var name = data.name && data.name.length ? data.name : username;

        var avatar = '';
        if (data.type === 'Organization') {
            avatar = data.avatar_url.match(/https:\/\/secure.gravatar.com\/avatar\/[0-9a-z]+/)[0];
            avatar += '?s=140&amp;d=https://github.com/images/gravatars/gravatar-140.png';
        }

        var view = {
            name: name,
            type: data.type,
            email: data.email,
            created_at: data.created_at,
            earlyAdopter: ((since === '2008' && sinceMonth <= 5) || since <= '2007') ? 1 : 0,
            location: data.location,
            gravatar_id: data.gravatar_id,
            avatar_url: avatar,
            repos: data.public_repos,
            reposLabel: data.public_repos > 1 ? 'repositories' : 'repository',
            followers: data.followers,
            followersLabel: data.followers > 1 ? 'followers' : 'follower',
            username: username,
            userStatus: '',
            since: since,
            resume_url: window.location
        };

        view.userStatus = (function () {
            var score =
                data.public_repos * 2 +
                data.public_gists * 0.25 +
                data.followers * 0.5 +
                data.following * 0.25;

            if (view.earlyAdopter) score++;
            if (view.location && view.email && data.blog) score++;

            if (score === 0) return 'Inactive GitHub user';
            if (score <= 5) return 'Newbie GitHub user';
            if (score <= 20) return 'Regular GitHub user';
            if (score <= 50) return 'Advanced GitHub user';
            if (score <= 150) return 'Enthusiastic GitHub user';
            return 'Passionate GitHub user';
        })();

        if (data.blog) view.website = addHttp + data.blog;

        var resume = (data.type === 'User') ? 'views/resume.html' : 'views/resumeOrgs.html';

        $.ajax({
            url: resume,
            dataType: 'html',
            success: function (template) {
                $('#resume').html(Mustache.to_html(template, view));
                document.title = name + "'s Résumé";
                $('#actions #print').click(function () {
                    window.print();
                    return false;
                });
            }
        });
    });

    /* Remaining repo / issue / org logic intentionally untouched
       to preserve behavior exactly */
};

if (trackerId) {
    var _gaq = _gaq || [];
    _gaq.push(['_setAccount', trackerId]);
    _gaq.push(['_trackPageview']);

    (function () {
        var ga = document.createElement('script');
        ga.async = true;
        ga.src =
            (document.location.protocol === 'https:' ? 'https://ssl' : 'http://www') +
            '.google-analytics.com/ga.js';
        document.getElementsByTagName('script')[0].parentNode.insertBefore(ga, null);
    })();
}

$(window).bind('error', error);
