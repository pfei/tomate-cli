export function displayHelp() {
  console.log(`
  Usage: tomate [options]
  
  Options:
    --help                   Show this help message and exit
    --stats                  Show productivity stats and exit
    --report                 Show time report grouped by task (formatted)
    --report-json            Show time report as JSON (pipeable to jq)
    --reset-config           Reset configuration to defaults
    --config-path <p>        Use a custom config file path
    --metrics-path <p>       Use a custom metrics file path
    --set-config-path <p>    Save the config file path for future runs
    --set-metrics-path <p>   Save the metrics file path for future runs
    --show-paths             Show config and metrics file paths
    --task <name>            Set a label for the current session

  Key Controls (while running):
    p, space   Pause/Resume timer
    s          Skip session (press twice to confirm)
    c          Open config menu
    q          Quit
  `);
}
