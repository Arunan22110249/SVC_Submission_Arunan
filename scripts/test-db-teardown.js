const fs = require('fs');
const { execSync } = require('child_process');
if (fs.existsSync('.testdb_container')) {
  const id = fs.readFileSync('.testdb_container', 'utf8').trim();
  try {
    execSync(`docker rm -f ${id}`, { stdio: 'inherit' });
    fs.unlinkSync('.testdb_container');
    console.log('Removed test container', id);
  } catch (e) {
    console.warn('Failed to remove container:', e.message || e);
  }
} else {
  console.log('No test container file found; nothing to teardown.');
}
