import os
from pathlib import Path
import subprocess
import sys
import tempfile


root = Path(__file__).resolve().parent
repo = root.parent
message = sys.argv[1] if len(sys.argv) > 1 else "Publish 잔류"
environment = {**os.environ, "GIT_TERMINAL_PROMPT": "0"}


def git(*args, env=environment, **kwargs):
    return subprocess.check_output(["git", *args], cwd=repo, env=env, **kwargs)


git("fetch", "origin", "refs/heads/gh-pages")
parent = git("rev-parse", "FETCH_HEAD", text=True).strip()
with tempfile.TemporaryDirectory(prefix="game-pages-") as temp:
    site = Path(temp) / "site"
    subprocess.run([sys.executable, str(root / "package-web.py"), str(site)], check=True)
    env = {**environment, "GIT_INDEX_FILE": str(Path(temp) / "index"), "GIT_WORK_TREE": str(site)}
    git("read-tree", "--empty", env=env)
    git("add", "-A", env=env)
    tree = git("write-tree", env=env, text=True).strip()
    commit = git(
        "-c", "user.name=Codex", "-c", "user.email=codex@openai.com",
        "commit-tree", tree, "-p", parent, env=env, input=message + "\n", text=True,
    ).strip()
    git("push", "origin", commit + ":refs/heads/gh-pages", env=env)
    print("Published", commit)
