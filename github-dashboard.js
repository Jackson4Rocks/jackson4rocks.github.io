
(function () {
  "use strict";

  const USER = "Jackson4Rocks";
  const API = "https://api.github.com";
  const PROFILE_URL = "https://github.com/" + USER;
  const CACHE_PREFIX = "portfolio-gh-dashboard-v1:";
  const CACHE_TTL = 5 * 60 * 1000;
  const root = document.querySelector(".gh-dashboard");
  if (!root) return;

  const find = (selector) => root.querySelector(selector);
  const number = (value) => new Intl.NumberFormat().format(Number(value) || 0);
  const escapeHTML = (value) => String(value == null ? "" : value).replace(/[&<>"']/g, function (character) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character];
  });

  function readCache(path) {
    try {
      const value = sessionStorage.getItem(CACHE_PREFIX + path);
      return value ? JSON.parse(value) : null;
    } catch (_) {
      return null;
    }
  }

  function writeCache(path, data) {
    try {
      sessionStorage.setItem(CACHE_PREFIX + path, JSON.stringify({ savedAt: Date.now(), data: data }));
    } catch (_) {}
  }

  async function fetchResource(path, force) {
    const cached = readCache(path);
    if (!force && cached && Date.now() - cached.savedAt < CACHE_TTL) {
      return { data: cached.data, cached: true, stale: false };
    }

    try {
      const response = await fetch(API + path, {
        headers: {
          "Accept": "application/vnd.github+json",
          "X-GitHub-Api-Version": "2022-11-28"
        },
        cache: "no-store"
      });
      if (!response.ok) {
        const message = response.status === 403
          ? "GitHub API rate limit reached."
          : "GitHub returned HTTP " + response.status + ".";
        throw new Error(message);
      }
      const data = await response.json();
      writeCache(path, data);
      return { data: data, cached: false, stale: false };
    } catch (error) {
      if (cached && cached.data) {
        return { data: cached.data, cached: true, stale: true };
      }
      throw error;
    }
  }

  function setStatus(message, state) {
    const status = find("#gh-dashboard-status");
    if (!status) return;
    status.dataset.state = state || "live";
    const text = status.querySelector(".gh-status-text");
    if (text) text.textContent = message;
  }

  function setText(selector, value) {
    const element = find(selector);
    if (element) element.textContent = value;
  }

  function relativeTime(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    const seconds = Math.max(0, Math.floor((Date.now() - date.getTime()) / 1000));
    if (seconds < 60) return "just now";
    if (seconds < 3600) return Math.floor(seconds / 60) + "m ago";
    if (seconds < 86400) return Math.floor(seconds / 3600) + "h ago";
    if (seconds < 30 * 86400) return Math.floor(seconds / 86400) + "d ago";
    return date.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
  }

  function renderProfile(profile) {
    if (!profile) return;
    const avatar = find("#gh-avatar");
    const name = find("#gh-profile-name");
    const handle = find("#gh-profile-handle");
    const bio = find("#gh-profile-bio");
    const link = find("#gh-profile-link");
    const since = find("#gh-member-since");

    if (avatar && profile.avatar_url) {
      avatar.src = profile.avatar_url;
      avatar.alt = (profile.name || profile.login || USER) + " GitHub avatar";
    }
    if (name) name.textContent = profile.name || profile.login || USER;
    if (handle) handle.textContent = "@" + (profile.login || USER);
    if (bio) bio.textContent = profile.bio || "Open-source developer working across Linux, Android and systems software.";
    if (link) link.href = profile.html_url || PROFILE_URL;
    if (since && profile.created_at) {
      since.textContent = "On GitHub since " + new Date(profile.created_at).getFullYear();
    }
  }

  function renderStats(profile, repos) {
    const repoCount = profile && Number.isFinite(profile.public_repos)
      ? profile.public_repos
      : (Array.isArray(repos) ? repos.length : null);
    const followers = profile && Number.isFinite(profile.followers) ? profile.followers : null;
    const stars = Array.isArray(repos) ? repos.reduce(function (total, repo) {
      return total + (Number(repo.stargazers_count) || 0);
    }, 0) : null;
    const forks = Array.isArray(repos) ? repos.reduce(function (total, repo) {
      return total + (Number(repo.forks_count) || 0);
    }, 0) : null;

    setText("#gh-stat-repos", repoCount == null ? "—" : number(repoCount));
    setText("#gh-stat-followers", followers == null ? "—" : number(followers));
    setText("#gh-stat-stars", stars == null ? "—" : number(stars));
    setText("#gh-stat-forks", forks == null ? "—" : number(forks));

    if (Array.isArray(repos)) {
      const note = repos.length + " public repositories loaded";
      setText("#gh-stat-repo-note", note);
      setText("#gh-stat-star-note", "Across loaded repositories");
      setText("#gh-stat-fork-note", "Across loaded repositories");
    }
  }

  let allRepositories = [];

  function repositoryCard(repo) {
    const name = escapeHTML(repo.name);
    const description = escapeHTML(repo.description || "No description provided.");
    const url = escapeHTML(repo.html_url || (PROFILE_URL + "?tab=repositories"));
    const language = repo.language
      ? '<span class="gh-repo-language"><i class="gh-lang-dot" aria-hidden="true"></i>' + escapeHTML(repo.language) + "</span>"
      : "";
    const updated = repo.updated_at ? relativeTime(repo.updated_at) : "";
    return '<a class="gh-repo-card" href="' + url + '" target="_blank" rel="noopener noreferrer">' +
      '<span class="gh-repo-top"><span class="gh-repo-name">' + name + '</span><span class="gh-repo-arrow" aria-hidden="true">↗</span></span>' +
      '<span class="gh-repo-description">' + description + '</span>' +
      '<span class="gh-repo-meta">' + language +
      '<span class="gh-repo-stat" aria-label="' + number(repo.stargazers_count) + ' stars">☆ ' + number(repo.stargazers_count) + '</span>' +
      '<span class="gh-repo-stat" aria-label="' + number(repo.forks_count) + ' forks">⑂ ' + number(repo.forks_count) + '</span>' +
      (updated ? '<span class="gh-repo-updated">' + escapeHTML(updated) + '</span>' : "") +
      '</span></a>';
  }

  function renderRepositories(repositories) {
    allRepositories = Array.isArray(repositories) ? repositories.slice() : [];
    applyRepositoryFilters();
    setText("#gh-repo-count", number(allRepositories.length) + " repositories");
  }

  function applyRepositoryFilters() {
    const grid = find("#gh-repo-grid");
    const empty = find("#gh-repo-empty");
    if (!grid || !empty) return;

    const search = (find("#gh-repo-search") && find("#gh-repo-search").value || "").trim().toLowerCase();
    const sort = find("#gh-repo-sort") ? find("#gh-repo-sort").value : "updated";
    let visible = allRepositories.filter(function (repo) {
      return !search ||
        String(repo.name || "").toLowerCase().includes(search) ||
        String(repo.description || "").toLowerCase().includes(search) ||
        String(repo.language || "").toLowerCase().includes(search);
    });

    visible.sort(function (a, b) {
      if (sort === "stars") return (b.stargazers_count || 0) - (a.stargazers_count || 0);
      if (sort === "forks") return (b.forks_count || 0) - (a.forks_count || 0);
      if (sort === "name") return String(a.name).localeCompare(String(b.name));
      return new Date(b.updated_at || 0) - new Date(a.updated_at || 0);
    });

    grid.innerHTML = visible.map(repositoryCard).join("");
    empty.hidden = visible.length !== 0;
    if (visible.length === 0) {
      empty.textContent = allRepositories.length
        ? "No repositories match that search."
        : "Repository data is not available right now. Try refreshing in a moment.";
    }
    setText("#gh-repo-count", visible.length === allRepositories.length
      ? number(allRepositories.length) + " repositories"
      : number(visible.length) + " of " + number(allRepositories.length) + " repositories");
  }

  function renderLanguages(repositories) {
    const container = find("#gh-language-list");
    if (!container) return;
    const counts = {};
    (repositories || []).forEach(function (repo) {
      if (repo.language) counts[repo.language] = (counts[repo.language] || 0) + 1;
    });
    const values = Object.keys(counts).map(function (name) {
      return { name: name, count: counts[name] };
    }).sort(function (a, b) {
      return b.count - a.count;
    }).slice(0, 6);

    if (!values.length) {
      container.innerHTML = '<p class="gh-empty">No language data available yet.</p>';
      return;
    }

    const total = values.reduce(function (sum, item) { return sum + item.count; }, 0);
    container.innerHTML = values.map(function (item) {
      const percent = Math.round(item.count / total * 100);
      return '<div class="gh-language-row">' +
        '<span class="gh-language-name">' + escapeHTML(item.name) + '</span>' +
        '<span class="gh-language-track"><span class="gh-language-fill" style="display:block;width:' + percent + '%"></span></span>' +
        '<span class="gh-language-percent">' + percent + '%</span>' +
        '</div>';
    }).join("");
  }

  function eventInfo(event) {
    const payload = event.payload || {};
    const types = {
      PushEvent: { icon: "↑", text: "Pushed " + ((payload.commits && payload.commits.length) || 0) + " commit(s)" },
      CreateEvent: { icon: "+", text: "Created " + (payload.ref_type || "a repository item") },
      IssuesEvent: { icon: "◇", text: (payload.action || "Updated") + " an issue" },
      PullRequestEvent: { icon: "⇄", text: (payload.action || "Updated") + " a pull request" },
      WatchEvent: { icon: "☆", text: "Starred a repository" },
      ReleaseEvent: { icon: "○", text: "Published a release" },
      ForkEvent: { icon: "⑂", text: "Forked a repository" }
    };
    return types[event.type] || { icon: "·", text: String(event.type || "Activity").replace(/Event$/, "") };
  }

  function renderActivity(events) {
    const container = find("#gh-activity-list");
    if (!container) return;
    const relevant = (events || []).filter(function (event) {
      return ["PushEvent", "CreateEvent", "IssuesEvent", "PullRequestEvent", "WatchEvent", "ReleaseEvent", "ForkEvent"].includes(event.type);
    }).slice(0, 8);

    if (!relevant.length) {
      container.innerHTML = '<div class="gh-empty">No recent public events were returned by GitHub.</div>';
      return;
    }

    container.innerHTML = relevant.map(function (event) {
      const info = eventInfo(event);
      const repoName = event.repo && event.repo.name ? event.repo.name : USER;
      const href = "https://github.com/" + encodeURIComponent(repoName).replace("%2F", "/");
      return '<a class="gh-activity-item" href="' + escapeHTML(href) + '" target="_blank" rel="noopener noreferrer">' +
        '<span class="gh-activity-icon" aria-hidden="true">' + info.icon + '</span>' +
        '<span class="gh-activity-copy"><span class="gh-activity-title">' + escapeHTML(info.text) + '</span>' +
        '<span class="gh-activity-repo">' + escapeHTML(repoName) + '</span></span>' +
        '<time class="gh-activity-time" datetime="' + escapeHTML(event.created_at || "") + '">' + escapeHTML(relativeTime(event.created_at)) + '</time>' +
        '</a>';
    }).join("");
  }

  async function loadDashboard(force) {
    const refresh = find("#gh-refresh");
    if (refresh) {
      refresh.disabled = true;
      refresh.textContent = "Refreshing…";
    }
    setStatus(force ? "Refreshing public GitHub data…" : "Connecting to GitHub…", "loading");

    const paths = [
      "/users/" + USER,
      "/users/" + USER + "/repos?per_page=100&sort=updated&type=owner",
      "/users/" + USER + "/events/public?per_page=30"
    ];
    const results = await Promise.allSettled(paths.map(function (path) {
      return fetchResource(path, Boolean(force));
    }));

    const outcomes = results.map(function (result) {
      return result.status === "fulfilled" ? result.value : null;
    });
    const profile = outcomes[0] && outcomes[0].data;
    const repositories = outcomes[1] && outcomes[1].data;
    const events = outcomes[2] && outcomes[2].data;

    if (profile) renderProfile(profile);
    if (Array.isArray(repositories)) {
      renderRepositories(repositories);
      renderLanguages(repositories);
    } else {
      setText("#gh-repo-count", "Unavailable");
      const empty = find("#gh-repo-empty");
      if (empty) {
        empty.hidden = false;
        empty.textContent = "GitHub's repository endpoint could not be reached. Refresh to try again.";
      }
      const grid = find("#gh-repo-grid");
      if (grid) grid.innerHTML = "";
    }
    renderStats(profile, Array.isArray(repositories) ? repositories : null);
    if (Array.isArray(events)) renderActivity(events);
    else {
      const activity = find("#gh-activity-list");
      if (activity) activity.innerHTML = '<div class="gh-empty">Recent public events are temporarily unavailable.</div>';
    }

    const successful = outcomes.filter(Boolean);
    const stale = successful.some(function (item) { return item.stale; });
    const cached = successful.some(function (item) { return item.cached; });
    const failures = outcomes.filter(function (item) { return !item; }).length;
    if (failures === 0 && stale) setStatus("Showing saved public data · GitHub is temporarily unavailable", "error");
    else if (failures === 0 && cached) setStatus("Public data · recently cached in this tab", "live");
    else if (failures === 0) setStatus("Live public data · just refreshed", "live");
    else if (successful.length) setStatus("Partial GitHub data · some endpoints are unavailable", "error");
    else setStatus("GitHub data unavailable · check your connection and refresh", "error");

    if (refresh) {
      refresh.disabled = false;
      refresh.textContent = "Refresh ↻";
    }
  }

  function initializeTerminal() {
    const form = find("#gh-terminal-form");
    const input = find("#gh-terminal-input");
    const output = find("#gh-terminal-output");
    if (!form || !input || !output) return;

    function addLine(message, command) {
      const line = document.createElement("div");
      line.className = "gh-terminal-line";
      const prompt = document.createElement("span");
      prompt.className = "gh-terminal-prompt";
      prompt.textContent = "$";
      const text = document.createElement("span");
      text.className = command ? "gh-terminal-command" : "";
      text.textContent = message;
      line.appendChild(prompt);
      line.appendChild(text);
      output.appendChild(line);
      output.scrollTop = output.scrollHeight;
    }

    addLine("welcome to leon.profile", false);
    addLine("Type 'help' to see the available commands.", false);

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const command = input.value.trim().toLowerCase();
      if (!command) return;
      addLine(command, true);
      input.value = "";

      if (command === "clear") {
        output.innerHTML = "";
        return;
      }
      if (command === "help") {
        addLine("help · whoami · projects · github · interests · status · clear", false);
      } else if (command === "whoami") {
        addLine(USER + " — Leon Sony", false);
      } else if (command === "projects" || command === "repos") {
        addLine(allRepositories.length + " public repositories are indexed above.", false);
      } else if (command === "github") {
        addLine("Opening github.com/" + USER, false);
        window.open(PROFILE_URL, "_blank", "noopener,noreferrer");
      } else if (command === "interests") {
        addLine("Linux · Android · systems · open source · interface design", false);
      } else if (command === "status") {
        addLine("Offline until March 2027 · building in the background.", false);
      } else {
        addLine("Command not found: " + command + ". Type 'help' for available commands.", false);
      }
    });
  }

  const search = find("#gh-repo-search");
  const sort = find("#gh-repo-sort");
  if (search) search.addEventListener("input", applyRepositoryFilters);
  if (sort) sort.addEventListener("change", applyRepositoryFilters);
  const refresh = find("#gh-refresh");
  if (refresh) refresh.addEventListener("click", function () { loadDashboard(true); });

  initializeTerminal();
  loadDashboard(false).catch(function (error) {
    console.error("GitHub dashboard could not initialize:", error);
    setStatus("GitHub data unavailable · check your connection and refresh", "error");
    const empty = find("#gh-repo-empty");
    if (empty) {
      empty.hidden = false;
      empty.textContent = "GitHub's public API could not be reached. Please try refreshing.";
    }
    const refreshButton = find("#gh-refresh");
    if (refreshButton) {
      refreshButton.disabled = false;
      refreshButton.textContent = "Refresh ↻";
    }
  });
})();
