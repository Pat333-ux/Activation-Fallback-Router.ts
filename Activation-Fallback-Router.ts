// Activation-Fallback-Router.ts
// Beast System 3.0 — Activation Fallback Router

export class ActivationFallbackRouter {
  constructor(healthCheck, engines) {
    this.healthCheck = healthCheck;
    this.engines = engines;
  }

  // Determine fallback mode
  async determineFallback() {
    const health = await this.healthCheck.runHealthCheck();
    const issues = health.results;

    // ---- Trauma-Based Fallback ----
    if (issues.trauma > 70) {
      return {
        mode: "TRAUMA_SAFE_MODE",
        action: "Reduce all governance power; enable wellbeing-only routing"
      };
    }

    // ---- Constitutional Failure ----
    if (!issues.constitution) {
      return {
        mode: "CONSTITUTIONAL_PROTECTIVE_MODE",
        action: "Enable constitutional-only governance; freeze resolutions"
      };
    }

    // ---- Municipal Instability ----
    if (issues.municipal < 40) {
      return {
        mode: "MUNICIPAL_ISOLATION_MODE",
        action: "Isolate municipal engine; run global + constitutional only"
      };
    }

    // ---- Global Instability ----
    if (issues.global < 40) {
      return {
        mode: "GLOBAL_ISOLATION_MODE",
        action: "Disable global engine; run municipal + constitutional only"
      };
    }

    // ---- Engine Integrity Failure ----
    const failedEngines = Object.entries(issues.engines)
      .filter(([_, status]) => !status.ok)
      .map(([name]) => name);

    if (failedEngines.length > 0) {
      return {
        mode: "DIAGNOSTIC_MODE",
        action: `Run diagnostics on: ${failedEngines.join(", ")}`
      };
    }

    // ---- Dependency Failure ----
    if (issues.dependencies.length > 0) {
      return {
        mode: "DEPENDENCY_RECOVERY_MODE",
        action: "Attempt auto-repair of missing dependencies"
      };
    }

    // ---- Default Fallback ----
    return {
      mode: "SAFE_IDLE_MODE",
      action: "Hold system in idle state until conditions improve"
    };
  }

  // Execute fallback mode
  async enforceFallback() {
    const fallback = await this.determineFallback();

    switch (fallback.mode) {
      case "TRAUMA_SAFE_MODE":
        await this.engines.lucr.enterWellbeingOnlyMode();
        await this.engines.resolution.freezeAll();
        break;

      case "CONSTITUTIONAL_PROTECTIVE_MODE":
        await this.engines.constitutional.enterProtectiveMode();
        await this.engines.resolution.freezeAll();
        break;

      case "MUNICIPAL_ISOLATION_MODE":
        await this.engines.municipal.shutdown();
        break;

      case "GLOBAL_ISOLATION_MODE":
        await this.engines.global.shutdown();
        break;

      case "DIAGNOSTIC_MODE":
        await this.engines.kernelRuntime.enterDiagnosticMode();
        break;

      case "DEPENDENCY_RECOVERY_MODE":
        await this.engines.kernelRuntime.runDependencyRepair();
        break;

      case "SAFE_IDLE_MODE":
      default:
        await this.engines.kernelRuntime.enterIdleMode();
        break;
    }

    return fallback;
  }
}
