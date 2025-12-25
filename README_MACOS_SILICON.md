# Building LibreSprite on macOS Apple Silicon

This guide covers building LibreSprite on macOS with Apple Silicon (M1/M2/M3) processors.

## Prerequisites

### System Requirements
- macOS 11.0 (Big Sur) or later
- Xcode Command Line Tools or Xcode
- Homebrew package manager
- Apple Silicon Mac (arm64 architecture)

### Install Xcode Command Line Tools

```bash
xcode-select --install
```

### Install Homebrew

If you don't have Homebrew installed:

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

## Installing Dependencies

Install all required dependencies using Homebrew:

```bash
brew install gnutls freetype jpeg webp pixman sdl2 sdl2_image tinyxml2 \
             libarchive v8 ninja zlib xmlto dylibbundler cmake
```

## Building LibreSprite

### 1. Clone the Repository

If you haven't already cloned the repository:

```bash
git clone --recursive https://github.com/LibreSprite/LibreSprite
cd LibreSprite
```

Make sure you're on the `mac-silicon` branch:

```bash
git checkout mac-silicon
git submodule update --init --recursive
```

### 2. Create Build Directory

```bash
mkdir -p build
cd build
```

### 3. Configure with CMake

```bash
cmake \
  -DCMAKE_OSX_SYSROOT=/Applications/Xcode.app/Contents/Developer/Platforms/MacOSX.platform/Developer/SDKs/MacOSX.sdk \
  -DCMAKE_OSX_ARCHITECTURES=arm64 \
  -G Ninja \
  ..
```

**Note:** The `-DCMAKE_OSX_ARCHITECTURES=arm64` flag ensures the build is optimized for Apple Silicon.

### 4. Build

```bash
ninja libresprite
```

The build process may take several minutes depending on your system.

### 5. Install (Optional)

```bash
sudo ninja install
```

## Running LibreSprite

After building, you can find the LibreSprite application in:

```
build/bin/LibreSprite.app
```

You can run it directly:

```bash
open build/bin/LibreSprite.app
```

Or copy it to your Applications folder:

```bash
cp -r build/bin/LibreSprite.app /Applications/
```

## Troubleshooting

### WebP Library Linking Issues

If you encounter WebP library linking errors, ensure you have the latest version of libwebp:

```bash
brew upgrade webp
```

Then clean and rebuild:

```bash
cd build
rm -rf *
cmake \
  -DCMAKE_OSX_SYSROOT=/Applications/Xcode.app/Contents/Developer/Platforms/MacOSX.platform/Developer/SDKs/MacOSX.sdk \
  -DCMAKE_OSX_ARCHITECTURES=arm64 \
  -G Ninja \
  ..
ninja libresprite
```

### SDK Not Found

If CMake can't find the macOS SDK, verify its location:

```bash
xcodebuild -showsdks
```

Update the `CMAKE_OSX_SYSROOT` path accordingly.

### Missing Dependencies

If you get missing dependency errors, ensure all Homebrew packages are installed:

```bash
brew list
```

Reinstall any missing packages from the dependencies list above.

### Clean Build

If you need to start fresh:

```bash
cd LibreSprite
rm -rf build
mkdir build
cd build
```

Then follow the configuration and build steps again.

## Creating a DMG (Distribution)

To create a distributable DMG package:

```bash
ninja package
```

This will create a `.dmg` file in the `build` directory that can be distributed to other macOS users.

## Known Issues

- This branch (`mac-silicon`) contains Apple Silicon-specific fixes
- WebP library linking has been fixed in recent commits
- Code signing is included in DMG creation

## Additional Resources

- [Main Installation Guide](INSTALL.md)
- [Contributing Guide](CONTRIBUTING.md)
- [LibreSprite Website](https://libresprite.github.io/)
- [GitHub Repository](https://github.com/LibreSprite/LibreSprite)

## Support

For issues specific to macOS Silicon builds:
- [Discord](https://discord.gg/95gbyU5)
- [Matrix](https://matrix.to/#/%23libresprite:matrix.org)
- [GitHub Issues](https://github.com/LibreSprite/LibreSprite/issues)
