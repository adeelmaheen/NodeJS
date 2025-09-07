const fs = require('fs');

fs.stat('example.txt', (err, stats) => {
  if (err) {
    console.error('Error fetching stats:', err);
    return;
  }

  console.log('--- File Metadata ---');
  console.log('Size (bytes):', stats.size);
  console.log('Created (birthtime):', stats.birthtime);
  console.log('Accessed (atime):', stats.atime);
  console.log('Modified (mtime):', stats.mtime);
  console.log('Metadata Changed (ctime):', stats.ctime);
  
  console.log('\n--- Filesystem Info ---');
  console.log('Device ID (dev):', stats.dev);
  console.log('Inode number (ino):', stats.ino);
  console.log('Mode (bit-field):', stats.mode);
  console.log('Hard links (nlink):', stats.nlink);
  console.log('User ID (uid):', stats.uid);
  console.log('Group ID (gid):', stats.gid);
  console.log('Special device ID (rdev):', stats.rdev);
  console.log('Block size (blksize):', stats.blksize);
  console.log('Allocated blocks (blocks):', stats.blocks);

  console.log('\n--- Type Checks ---');
  console.log('Is File:', stats.isFile());
  console.log('Is Directory:', stats.isDirectory());
  console.log('Is Symbolic Link:', stats.isSymbolicLink());
  console.log('Is Block Device:', stats.isBlockDevice());
  console.log('Is Character Device:', stats.isCharacterDevice());
  console.log('Is FIFO:', stats.isFIFO());
  console.log('Is Socket:', stats.isSocket());
});
