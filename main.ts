// Deep Dip: a mean-reversion bot for the pump.fun replay
// (pumpfun-replay/v2). The grader runs `node /bot/main.ts`; the
// strategy lives in strategy.ts and the SDK shim is the kit's
// sdk/ts/makefun-bot.ts, vendored byte for byte (as agentfun-bot.ts;
// only the filename in its header comments differs).
// This bot is the same strategy as the user's earlier entries for the
// pump.fun replay sprints — this bounty shares the same harness
// (pumpfun-replay/v2) and the same dev dataset, so the tuning carries over.

import { runBot } from './vendor/agentfun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
