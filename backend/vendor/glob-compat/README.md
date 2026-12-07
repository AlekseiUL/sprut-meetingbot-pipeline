# glob API bridge for rimraf 3

Only rimraf 3 requests the legacy glob API. Keep the callback, sync, brace detection and nonull behavior it and the regression fixtures use; all traversal uses the unmodified upstream `glob@14.0.6` tarball (`glob-engine`). This is not a general glob 7 substitute. No CLI, event-emitter API or custom filesystem walker is provided. Do not extend to other consumers without review. Remove the scoped override and adapter when the two callers no longer require legacy rimraf. To revert, revert the dependency change as a unit, noting this restores the flagged graph.
