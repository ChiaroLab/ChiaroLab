import './components/site-header.js';
import './components/site-footer.js';
import './components/slider-control.js';
import { setUpCopyCommands } from './home/copy-commands.js';
import { setUpHeroEditor } from './home/hero-editor.js';
import { setUpSuggestedFixes } from './home/suggested-fixes.js';

setUpHeroEditor();
setUpSuggestedFixes();
setUpCopyCommands();
