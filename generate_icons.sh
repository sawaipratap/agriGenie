#!/bin/bash

# Script to generate app icons for Android and iOS from the source icon
SOURCE_ICON="assets/logos/agrigenie_app_icon.png"

echo "Generating Android app icons..."

# Android mipmap sizes
mkdir -p android/app/src/main/res/mipmap-mdpi
mkdir -p android/app/src/main/res/mipmap-hdpi
mkdir -p android/app/src/main/res/mipmap-xhdpi
mkdir -p android/app/src/main/res/mipmap-xxhdpi
mkdir -p android/app/src/main/res/mipmap-xxxhdpi

# Generate Android icons
sips -z 48 48 "$SOURCE_ICON" --out android/app/src/main/res/mipmap-mdpi/ic_launcher.png
sips -z 72 72 "$SOURCE_ICON" --out android/app/src/main/res/mipmap-hdpi/ic_launcher.png
sips -z 96 96 "$SOURCE_ICON" --out android/app/src/main/res/mipmap-xhdpi/ic_launcher.png
sips -z 144 144 "$SOURCE_ICON" --out android/app/src/main/res/mipmap-xxhdpi/ic_launcher.png
sips -z 192 192 "$SOURCE_ICON" --out android/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png

# Round icons (same sizes)
sips -z 48 48 "$SOURCE_ICON" --out android/app/src/main/res/mipmap-mdpi/ic_launcher_round.png
sips -z 72 72 "$SOURCE_ICON" --out android/app/src/main/res/mipmap-hdpi/ic_launcher_round.png
sips -z 96 96 "$SOURCE_ICON" --out android/app/src/main/res/mipmap-xhdpi/ic_launcher_round.png
sips -z 144 144 "$SOURCE_ICON" --out android/app/src/main/res/mipmap-xxhdpi/ic_launcher_round.png
sips -z 192 192 "$SOURCE_ICON" --out android/app/src/main/res/mipmap-xxxhdpi/ic_launcher_round.png

echo "✓ Android icons generated successfully!"

echo "Generating iOS app icons..."

# Create iOS AppIcon directory if it doesn't exist
mkdir -p ios/AppIcon.appiconset

# Generate iOS icons (various sizes for different devices)
# iPhone sizes
sips -z 40 40 "$SOURCE_ICON" --out ios/AppIcon.appiconset/Icon-40.png
sips -z 60 60 "$SOURCE_ICON" --out ios/AppIcon.appiconset/Icon-60.png
sips -z 58 58 "$SOURCE_ICON" --out ios/AppIcon.appiconset/Icon-58.png
sips -z 87 87 "$SOURCE_ICON" --out ios/AppIcon.appiconset/Icon-87.png
sips -z 80 80 "$SOURCE_ICON" --out ios/AppIcon.appiconset/Icon-80.png
sips -z 120 120 "$SOURCE_ICON" --out ios/AppIcon.appiconset/Icon-120.png
sips -z 180 180 "$SOURCE_ICON" --out ios/AppIcon.appiconset/Icon-180.png

# iPad sizes
sips -z 20 20 "$SOURCE_ICON" --out ios/AppIcon.appiconset/Icon-20.png
sips -z 29 29 "$SOURCE_ICON" --out ios/AppIcon.appiconset/Icon-29.png
sips -z 76 76 "$SOURCE_ICON" --out ios/AppIcon.appiconset/Icon-76.png
sips -z 152 152 "$SOURCE_ICON" --out ios/AppIcon.appiconset/Icon-152.png
sips -z 167 167 "$SOURCE_ICON" --out ios/AppIcon.appiconset/Icon-167.png

# App Store
sips -z 1024 1024 "$SOURCE_ICON" --out ios/AppIcon.appiconset/Icon-1024.png

echo "✓ iOS icons generated successfully!"
echo ""
echo "All app icons have been generated!"
echo "For iOS: You'll need to add these to Xcode manually or use the files in ios/AppIcon.appiconset/"
