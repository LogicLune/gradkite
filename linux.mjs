// Each command is an independent demonstration from a fictional Ubuntu system.
// No command line or user input is passed to a shell.
const units = `Meet Linux|Identify the system, the account and the command interpreter.|Linux is the kernel. Ubuntu packages it with user tools and a desktop. A terminal gives you access to a shell such as Bash. Type only the command after the prompt.|2|Show the current username.|Which component interprets your typed command?|Shell|Wallpaper|File manager
uname -s§Linux§Read the kernel name.
whoami§lea§Print the effective username.
echo "$SHELL"§/bin/bash§Inspect the configured login shell. Your current interpreter can differ.
cat /etc/os-release§NAME="Ubuntu"~ID=ubuntu~…§Read the distribution information. This is an excerpt.

Help and Manuals|Learn to check a command before using it.|A manual lists a command’s purpose, flags and arguments. In a manual viewer, press / to search and q to leave. Built-in shell commands also have Bash help.|3|Read the Bash help entry for cd.|How do you normally leave a manual pager?|Press q|Close all applications|Type sudo
type cd§cd is a shell builtin§Check whether Bash handles the command itself.
man ls§LS(1)   List directory contents~…§Read a command manual with usage and options.
help cd§cd: cd [-L| -P] [dir]~Change the shell working directory.§Read help for a shell built-in.
ls --help§Usage: ls [OPTION]... [FILE]...~…§Get a short reference for a GNU tool.

Find Your Location|Navigate absolute and relative paths.|The directory tree begins at /. Your home is one branch of that tree. An absolute path begins at the root. A relative path begins in the current directory. Each example starts in /home/lea/lab.|3|Move up one directory and confirm where you landed.|What does the two-dot path mean?|Parent directory|Root in every case|Hidden file
pwd§/home/lea/lab§Print the absolute path of the current directory.
cd / && pwd§/§Visit the root and print the path if the change succeeds.
cd .. && pwd§/home/lea§Move to the parent and check the new location.
cd ~ && pwd§/home/lea§The shell expands a bare tilde to your home directory.

List Files|See hidden entries, sizes and detailed permissions.|The first character in a long listing indicates the entry type. A leading dot hides a name from ordinary listings. The remaining permission characters describe owner, group and others.|2|Include hidden entries but omit the special dot directories.|Which entry is hidden by default?|.notes|report.txt|lab
ls§data  report.txt§See ordinary names in the working directory.
ls -A§.notes  data  report.txt§Include hidden names without listing . and ..
ls -lh report.txt§-rw-r--r-- 1 lea team 2.0K Jan 8 09:00 report.txt§Show a human-readable file size and the owner.
ls -d data§data§List the directory itself in place of its contents.

Create a Workspace|Make nested directories and a first file.|Folders organize related work. Use a new practice directory when learning. mkdir normally fails if its parent is missing. touch can also change an existing file’s timestamps.|2|Create a directory and any missing parents in one command.|Which flag creates missing parent directories?|-p|-a|-l
mkdir notes§No output on success§Create a single new directory.
mkdir -p project/data/raw§No output on success§Build all missing levels in one operation.
touch draft.txt§New empty file if absent§Create an empty file or refresh its modification time.
stat -c %s draft.txt§0§Print the size of an empty file in bytes.

Names and Wildcards|Control how Bash splits words and expands patterns.|Unquoted spaces separate arguments. Quotes hold a phrase together. The shell normally expands a matching wildcard before starting a program. These examples assume two text files and a photo.|3|List every text file using a star pattern.|Which pattern matches exactly one character in a name?|?|*|..
ls "day one.txt"§day one.txt§Double quotes make the name one argument.
ls day\\ one.txt§day one.txt§A backslash protects the next space.
ls *.txt§day one.txt  log1.txt§An unquoted star matches a sequence of characters.
ls log?.txt§log1.txt§A question mark represents exactly one character.

Read and Edit Text|Choose a viewer, an editor or just part of a file.|A file can have millions of lines. Inspect a small slice before opening the whole thing. In nano use Ctrl+O and Enter to save, then Ctrl+X to leave. Here the editor is a preview.|3|Read the last two lines of the sample file.|Which tool can change text interactively?|nano|head|tail
cat list.txt§tea~rice~oats~milk§Print the entire short file to standard output.
head -n 2 list.txt§tea~rice§Inspect only the start of the file.
tail -n 2 list.txt§oats~milk§Inspect the end, where recent log lines often appear.
nano list.txt§[ Editor preview ]~tea · rice · oats · milk§Open a text editor. Save to a new file when preserving the original.

Copy and Rename|Distinguish copies, moves and comparisons.|A copy gives you another file. A move can change a location or a name. Ordinary cp and mv can replace a destination. Use interactive mode when an existing file matters.|2|Rename draft.txt to final.txt with an overwrite prompt if needed.|Which operation keeps the original path?|cp|mv|Renaming with mv
cp -i draft.txt copy.txt§draft.txt  copy.txt§Copy the file. The preview lists the two resulting names.
mv -i draft.txt final.txt§final.txt§Rename the source. The preview shows the new name.
cp -ri notes backup§backup/…§Copy a directory recursively to a new destination.
diff -q draft.txt copy.txt§No output for equal files§Compare two copies without printing their full contents.

Remove Files Carefully|Recognize what removal does in a disposable simulation.|Shell removal can bypass the desktop trash. Check the full path and keep a backup. This lesson simulates declining an interactive removal and handling a nonempty folder.|3|Find the tool that only removes an empty directory.|What does rmdir do to a nonempty directory?|It refuses|It empties the folder|It hides the contents
ls -A notes§draft.txt§Check the folder, including hidden names.
rm -i draft.txt§Remove regular file? n~File kept§The simulated reply is no. Never approve an unfamiliar target.
rmdir notes§Directory not empty§This refuses to remove a directory containing files.
test -e draft.txt && echo kept§kept§Check that the demonstration file still exists.

Streams and Redirection|Route text into a program or a file.|Programs can receive standard input and produce standard output and standard error. A single output arrow can replace a file’s contents. A double arrow appends. All destinations here are fictional.|3|Append a line to the end of a log.|Which operator appends output?|>>|>|<
echo tea§tea§Print a line to the terminal.
echo tea > fresh.txt§fresh.txt → tea§Write output to a file. An existing file would be truncated.
echo milk >> log.txt§tea~milk§Append milk after the existing line of tea.
wc -l < log.txt§2§Use a file as input so wc prints the count without a filename.

Pipes and Counts|Feed one program’s output into the next.|A pipe connects standard output on the left to standard input on the right. Sort before uniq when equal values may be far apart. Our list is tea, milk, tea.|4|Count occurrences of each distinct product.|Why sort before uniq?|It groups identical neighbors|It removes all duplicates|It turns words into numbers
wc -l items.txt§3 items.txt§Count newline characters in this three-line file.
sort items.txt§milk~tea~tea§Order the lines while leaving the file unchanged.
sort items.txt | uniq§milk~tea§Collapse adjacent repeats.
sort items.txt | uniq -c§1 milk~2 tea§Show how many times each grouped line appears.

Search Inside Files|Narrow a log to the lines that matter.|grep prints lines matching a pattern. Options can ignore case, show line numbers, invert a match or count matching lines. Patterns and file names are separate arguments.|2|Find errors regardless of letter case and show line numbers.|What does the n option show?|Line numbers|Network names|New files
grep ERROR app.log§ERROR timeout§Look for an exact uppercase pattern.
grep -in error app.log§2:ERROR timeout~4:Error retry§Combine case-insensitive matching with line numbers.
grep -v INFO app.log§ERROR timeout~Error retry§Keep lines without INFO.
grep -ic error app.log§2§Count matching lines, even when capitalization differs.

Find Files|Locate a file by name, type or size.|find walks a directory tree. Put the starting directory first. Quote a wildcard so the shell passes it intact to find for every nested folder.|2|Find regular CSV files under the current directory.|Why quote the star pattern?|Let find match nested names|Turn CSV into text|Change file permissions
find . -type d§.~./data~./data/raw§List directories starting here.
find . -type f -name '*.csv'§./data/raw/orders.csv§Match the filename of each regular file.
find data -type f -size +1M§data/photo.png§Find regular files larger than one mebibyte under data.
command -v python3§/usr/bin/python3§Find how the shell resolves a command name.

Transform Text|Select columns and transform simple line-based data.|For unquoted fields a delimiter is enough. A full CSV parser handles commas inside quoted values. The examples read tea,2 and milk,3 on separate lines.|4|Print the sum of the second column.|Which tool uses field variables such as $2?|awk|tr|cat
cut -d, -f1 cart.csv§tea~milk§Select the first comma-delimited field.
tr 'a-z' 'A-Z' < cart.csv§TEA,2~MILK,3§Translate lowercase ASCII letters to uppercase.
sed 's/tea/oats/' cart.csv§oats,2~milk,3§Print transformed lines. This invocation leaves the source untouched.
awk -F, '{s+=$2} END {print s}' cart.csv§5§Set the field separator, add quantities and print once at the end.

Users and Groups|Read identity and group membership.|Each file has an owner and group. Membership helps determine which permission bits apply. An administrator can grant additional privileges. Read the account information before considering any elevated operation.|2|Use id to print the group names for the current user.|What identifies the account numerically?|UID|PID|A port
id§uid=1000(lea) gid=1000(lea) groups=1000(lea),1001(team)§Inspect the user ID and the group IDs.
id -Gn§lea team§Print the names of all groups for this account.
groups§lea team§Show group memberships in a short form.
getent passwd lea§lea:x:1000:1000:Lea:/home/lea:/bin/bash§Read the account entry, including its home and login shell.

Read Permissions|Decode read, write and execute bits.|Read, write and execute are worth 4, 2 and 1. The three digits cover owner, group and others. On directories, execute allows traversing a path. Use only an expendable file for permission experiments.|3|Add execute permission only for the owner of the demo script.|What does 640 grant the group?|Read only|Write only|Full access
stat -c %A run.sh§-rw-r-----§The owner can read and write. The group can read.
stat -c %a run.sh§640§Read the same permissions in octal.
chmod u+x run.sh§-rwxr----- → 740§In the preview only the owner gains execute permission.
chmod 600 memo.txt§-rw------- → 600§The owner can read and write. Others have no mode permissions.

Links and Inodes|Compare a directory entry with a path reference.|An inode stores file metadata. Hard links share the same inode on one filesystem. A symbolic link contains a path that may stop resolving if its target moves.|2|Make a symbolic link named shortcut.|What can break after moving a target?|A symbolic link|An independent copy|The filesystem name
ln note.txt twin.txt§Two names · inode 42§Add a second hard link to the same underlying file.
ln -s note.txt shortcut§shortcut → note.txt§Make a symbolic link containing a target path.
readlink shortcut§note.txt§Read the stored path from a symbolic link.
ls -i note.txt twin.txt§42 note.txt   42 twin.txt§Compare inode numbers on the same volume.

Disks and Mounts|Distinguish a full filesystem from a large directory.|Linux attaches filesystems to directories called mount points. df reports filesystem capacity. du estimates disk usage for a path. These read-only examples help explain space usage.|3|Estimate total space used by the data folder.|Which tool shows filesystem capacity?|df|du|pwd
lsblk -o NAME,SIZE,MOUNTPOINT§vda  40G~└─vda1  40G  /§Inspect a sample device and its mount point.
df -h /§Size 40G   Used 24G   Avail 16G§Read a simplified capacity report for the root filesystem.
du -sh data§1.2G   data§Summarize the total disk usage under a folder.
findmnt /§/   /dev/vda1   ext4§Identify the filesystem backing a mount point.

Processes and Memory|Identify what is running and how busy the computer is.|A process is a running instance of a program. Its PID distinguishes it from others. The available memory column estimates space for new work. A small free count alone does not mean the machine is out of memory.|3|Inspect memory and swap in readable units.|What distinguishes two running copies of the same program?|Their PIDs|Their extension|The terminal font
ps -u lea§PID   CMD~421   bash~513   python3§Inspect processes belonging to the sample user.
top§Tasks 76 · CPU 12% · Memory 55%§Monitor activity. Press q to leave this live view on Linux.
free -h§Mem 8 GiB   available 3 GiB~Swap 2 GiB   used 0 B§Review current memory estimates.
uptime§up 2 hours, load average: 0.24, 0.30, 0.21§Read uptime and the one, five and fifteen minute load averages.

Jobs and Signals|Move a training exercise between foreground and background.|A shell job belongs to a shell session and can contain several processes. Ctrl+Z suspends a foreground job. Ctrl+C normally requests an interrupt. Each example assumes the matching sample job state.|4|Bring job 1 back to the foreground.|What does Ctrl+Z usually do?|Suspend the job|Delete the program|Log out
sleep 20 &§[1] 614§Start a harmless delay in the background and return to the prompt.
jobs -l§[1]+ 614 Stopped  sleep 20§Inspect the sample job after suspension.
bg %1§[1]+ sleep 20 &§Resume a stopped job in the background.
fg %1§sleep 20§Bring that job to the foreground and wait for it.

Services and Logs|Inspect a service on a systemd-based machine.|A service manager starts and tracks background units. Startup configuration and current state are separate. A service can be enabled for boot but stopped right now.|3|Read the last five entries from the sample service journal.|Which tool reads the systemd journal?|journalctl|systemctl enable|ls
systemctl status demo.service§demo.service · active (running)§Review the sample unit’s state and recent messages.
systemctl is-enabled demo.service§enabled§Check whether the sample service is enabled for activation.
journalctl -u demo.service -n 5§08:01 Starting~08:02 Ready~08:03 Open~08:04 Saved~08:05 Idle§Filter journal entries by service and show the most recent five.
journalctl -b -p err§No entries in this sample§Show error-level and more severe entries from this boot.

Packages on Ubuntu|Inspect installed software and available versions.|Debian and Ubuntu use package repositories. APT resolves dependencies and dpkg records installed packages. Check the plan first. A simulation changes no installed package.|4|Preview a package installation without installing anything.|What does the simulation flag do?|Shows the plan|Installs immediately|Removes dependencies
apt search '^tree$'§tree · directory listing tool§Find a package by name in the local package index.
apt show tree§Package: tree~Description: directory tree display§Read details about a candidate package.
dpkg -s bash§Status: install ok installed§Inspect the local package database.
apt-get -s install tree§Simulation · 1 new package§Preview planned changes. An actual installation may require administrator approval.

Local Networking|Read the local interface, route and resolver configuration.|An interface connects the machine to a network. A route chooses where packets go. DNS turns names into addresses. These examples inspect fictional local configuration.|2|Identify the default gateway.|Which component resolves a name?|DNS resolver|File owner|Shell history
ip -brief address§lo UNKNOWN 127.0.0.1/8~eth0 UP 192.0.2.8/24§Read sample interface names and local addresses.
ip route show default§default via 192.0.2.1 dev eth0§Read the route used when no more specific route matches.
hostname§lab-pc§Show the local machine name.
resolvectl status§Link 2 · eth0~DNS Server: 192.0.2.53§Inspect the simulated systemd resolver settings.

Archive a Folder|Bundle files and check what an archive contains.|A tar archive combines paths. Compression such as gzip reduces size when possible. Inspect names first and extract trusted archives to a fresh destination to avoid name conflicts.|2|List the contents without extracting anything.|Which flag lists an archive?|-t|-x|-c
tar -czf notes.tar.gz notes§Created notes.tar.gz§Create a compressed archive in the sample workspace.
tar -tzf notes.tar.gz§notes/~notes/day1.txt§List archive entries before choosing a destination.
tar -xzf notes.tar.gz -C empty§empty/notes/day1.txt§Extract this trusted sample into an existing empty folder.
sha256sum notes.tar.gz§Digest shown as 8a47… in this preview§Compare a full digest against a trusted expected value to check the bytes.

Environment Variables|Pass values to child programs and inspect a search path.|A shell variable is local until exported. Child processes receive exported variables. PATH contains directories searched for commands. Keep private values out of shared logs.|2|Make COURSE available to programs started by this shell.|Which action passes a variable to child programs?|export|echo|pwd
COURSE=linux§Shell variable set§An assignment has no spaces around the equals sign.
export COURSE=linux§Available to child processes§Mark the name for inclusion in the environment.
printenv COURSE§linux§Look up one exported value in the sample environment.
echo "$PATH"§/usr/local/bin:/usr/bin:/bin§Read a simplified directory search path.

Write a Bash Script|Connect script arguments to printed output.|A script stores shell instructions in a text file. A first line such as #!/usr/bin/env bash selects an interpreter when executed directly. Quote expansions to protect spaces. Our sample prints its first argument.|3|Check the script syntax without running its body.|What does $1 mean inside a script?|First argument|Process number|Last exit status
cat greet.sh§#!/usr/bin/env bash~echo "Hi $1"§Inspect the sample source before running it.
bash greet.sh Lea§Hi Lea§Pass Lea as the first positional argument.
bash -n greet.sh§No syntax errors in this sample§Parse the script without executing its commands. Logic can still be wrong.
bash greet.sh "Ari Lee"§Hi Ari Lee§Quotes keep the two words together as one argument.

Exit Codes and Conditions|Choose a branch based on success or failure.|An exit status of zero normally means success. The next command can inspect that result. Check the actual operation before interpreting a nonzero code as a failure.|2|Print a fallback only if the file check fails.|What usually represents success?|0|1|127
test -f data.csv && echo ready§ready§Run the right side only after a successful file test.
test -f absent.csv || echo missing§missing§Run a fallback after a false test.
if test -d data; then echo folder; fi§folder§Choose a branch when a directory exists.
false; echo $?§1§Print the status from the previous command immediately.

Loops and Functions|Repeat a safe task without retyping it.|A for loop visits values one at a time. A function names a reusable block. Always quote expanded filenames. Preview a list before turning a loop into a file-changing operation.|3|Define and call a function that greets Lea.|Which variable holds the loop item in these examples?|x|PATH|SHELL
for x in red blue; do echo "$x"; done§red~blue§Print two words one per line.
for x in *.csv; do echo "$x"; done§a.csv~b.csv§Preview matching filenames in this sample directory.
greet() { echo "Hi $1"; }; greet Lea§Hi Lea§Define a function and call it with one argument.
for x in 1 2 3; do echo "$((x*x))"; done§1~4~9§Use arithmetic expansion to calculate squares.

Schedule Work|Read schedules and prepare a job to run without a terminal.|A standard user cron entry has minute, hour, day of month, month and weekday followed by the command. The sample line 0 9 * * 1 means Monday at 09:00 in the scheduler’s timezone. Review an existing schedule before changing it.|3|List the current user’s scheduled cron jobs.|What does the first field in a standard user cron line specify?|Minute|Hour|Year
date '+%F %R'§2026-12-14 08:30§Check the example clock and date format.
timedatectl§Time zone: Asia/Kolkata§Check the machine’s configured timezone.
crontab -l§0 9 * * 1 /home/lea/report.sh§Inspect this user’s schedule. No jobs are created.
systemctl list-timers§NEXT 09:00   UNIT report.timer§Review upcoming systemd timer activations.

Project · Diagnose a Job|Find why a saved report never appeared.|A sample job was started at 09:00. Inspect the folder, check space, read errors and summarize them before suggesting a change. The output directory lacks write permission for the job user.|4|Count the occurrences of each error in the sample log.|Given free disk space and a permission error, what should you check next?|Job identity and folder permissions|Delete old data|Reinstall Linux
ls -ld reports§drwxr-xr-x 2 sam team reports§The folder owner is Sam. The sample job runs as Lea.
df -h reports§Available 16G · 60% used§Check that storage still has room.
grep -i denied report.log§Permission denied~Permission denied§Isolate the repeated write error.
sort report.log | uniq -c§2 Permission denied~1 Starting§Group repeated lines. Verify the account and intended destination before changing access.`;
const explanations =
  `Bash is a shell. It reads commands, expands variables and asks the operating system to run programs.
The usual manual viewer is a pager called less. Press q to return to the shell.
The path .. refers to the parent of the current folder. A single dot means the current folder.
A leading dot hides a name from the usual ls listing. Use ls -A to include it.
The -p option lets mkdir create each missing directory in a path.
In Bash filename patterns, ? matches one character. The * pattern can also match no characters.
The nano editor opens a buffer you can change. Use Ctrl+O to write and Ctrl+X to leave it.
Copying with cp keeps the source in place. Moving with mv changes its location or name.
An empty directory can be removed with rmdir. A file inside it, even a hidden one, prevents that.
The >> operator adds output at the end. A single > can erase the previous contents.
The uniq tool compares adjacent lines. Sorting first brings all copies of each line together.
The -n flag adds the original line number to each matching line from grep.
Quotes stop Bash from expanding the pattern in the current folder. This lets find apply it throughout the search.
In awk, $1 is the first field and $2 is the second. The -F option selects a field separator.
Linux uses the user ID, or UID, for account ownership. A PID identifies a process.
The middle digit applies to the group. In 640 it is 4, which gives read permission alone.
A symbolic link stores a path. If the target moves, that path can go missing. A hard link shares the file’s inode.
Use df to check free filesystem space. Use du to estimate how much space files under a particular path occupy.
Each running process has a process ID. Two copies of the same program can have different PIDs.
In an interactive shell, Ctrl+Z usually suspends the foreground job. Use fg to bring it back.
The journal collects messages from the system and its services. Use journalctl -u to filter by a unit.
The -s option asks apt-get to simulate the changes. It leaves the installed packages alone.
A DNS resolver looks up names such as example.org. A route tells the computer where to send traffic.
The -t operation lists members. With tar, -c creates an archive and -x extracts it.
Exporting a variable makes it part of the environment passed to child programs that start afterwards.
In Bash, $1 holds the first argument after the script name. Use "$1" to keep words with spaces together.
By convention a zero exit status indicates success. The shell stores the last status in $?.
The name after for is the loop variable. Bash assigns it the next value before executing the body.
User cron schedules start with minutes, followed by hours. The expression 0 9 starts at 09:00 on matching days.
The job runs as Lea. Only Sam can write to the shown directory under these mode bits. Check the intended owner and location before asking for an access change.`.split(
    "\n",
  );
export default units.split("\n\n").map((group, n) => {
  const [head, ...rows] = group.split("\n");
  const [title, summary, idea, target, task, question, ...answers] =
    head.split("|");
  const items = rows.map((line, i) => {
    const [example, result, meaning] = line.split("§");
    return {
      v: i + 1,
      example,
      result: result.replaceAll("~", "\n"),
      meaning,
      name: example,
    };
  });
  const goal = +target,
    cmd = items[goal - 1].example;
  if (items.length !== 4 || answers.length !== 3) throw Error(title);
  return {
    kind: "shell",
    title,
    summary,
    why: items.map((a) => a.meaning).join(" "),
    task,
    goal,
    question,
    answers,
    reason: explanations[n],
    items,
    drill: ["$ ", cmd, ""],
    label: "Command",
    start: 1,
    unit: "",
    out: "Terminal",
    idea,
    steps: [
      idea,
      items[goal - 1].meaning,
      "Try the commands in this lesson in the practice terminal. Each starts from its own sample state.",
    ],
    code: rows.join("\n"),
    language: "Bash",
  };
});
