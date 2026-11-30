import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';

const iconSource = 'android-assets/ic_launcher.xml';
const iconTarget = 'android/app/src/main/res/drawable/ic_launcher.xml';
const manifestPath = 'android/app/src/main/AndroidManifest.xml';

await mkdir('android/app/src/main/res/drawable', { recursive: true });
await copyFile(iconSource, iconTarget);

let manifest = await readFile(manifestPath, 'utf8');
manifest = manifest
  .replaceAll('android:icon="@mipmap/ic_launcher"', 'android:icon="@drawable/ic_launcher"')
  .replaceAll('android:roundIcon="@mipmap/ic_launcher_round"', 'android:roundIcon="@drawable/ic_launcher"');
if (!manifest.includes('android:icon="@drawable/ic_launcher"')) {
  throw new Error('Launcher icon entry was not found in AndroidManifest.xml');
}
await writeFile(manifestPath, manifest);
console.log('Custom X launcher icon applied.');
