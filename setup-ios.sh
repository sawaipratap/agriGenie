#!/bin/bash

# AgriGenie iOS Setup Script
# This script sets up the iOS project for building

echo "🌾 AgriGenie iOS Setup"
echo "======================"
echo ""

# Check if CocoaPods is installed
if ! command -v pod &> /dev/null; then
    echo "❌ CocoaPods not found!"
    echo ""
    echo "Please install CocoaPods first:"
    echo ""
    echo "Option 1 - Using Homebrew (recommended):"
    echo "  brew install cocoapods"
    echo ""
    echo "Option 2 - Using gem:"
    echo "  sudo gem install cocoapods"
    echo ""
    echo "After installing, run this script again."
    exit 1
fi

echo "✅ CocoaPods found: $(pod --version)"
echo ""

# Navigate to iOS directory
cd ios

echo "📦 Installing iOS dependencies..."
echo "This may take 5-10 minutes on first run..."
echo ""

# Install pods
pod install

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ iOS dependencies installed successfully!"
    echo ""
    echo "Next steps:"
    echo "1. Open the workspace: open ios/AgriGenie.xcworkspace"
    echo "2. Select your simulator or device"
    echo "3. Click Run (⌘R) to build and run"
    echo ""
    echo "Or run from command line:"
    echo "  npx react-native run-ios"
else
    echo ""
    echo "❌ Pod install failed!"
    echo ""
    echo "Try these fixes:"
    echo "1. Update CocoaPods:"
    echo "   sudo gem install cocoapods"
   echo ""
    echo "2. Clean and retry:"
    echo "   rm -rf ios/Pods ios/Podfile.lock"
    echo "   cd ios && pod install"
fi

cd ..
