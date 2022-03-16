# How to Compile libxayagame

In this tutorial, we'll compile libxayagame for C++ so that we can use it in other tutorials and even in our own games. 

## MSYS2

Download MSYS2 x86_64 (https://www.msys2.org/) from this link: 

https://github.com/msys2/msys2-installer/releases/download/2022-01-28/msys2-x86_64-20220128.exe

Install into default path `C:/msys64` then run MSYS2 MingGW 64-bit (**NOT** the 32-bit version) from your Start menu.

Update with pacman as follows.

	pacman -Syuu

Type 'Y' to close the terminal and restart MSYS2 MingGW 64-bit again. 

## Build & Install libxayagame

Next, run this command to get and run the script that will build libxayagame for you.

	curl -o ./build.sh https://raw.githubusercontent.com/xaya/XAYA_tutorial_code/master/libxayagame/Compile-scripts/build.sh; ./build.sh

You may need to press `Enter` and enter `Y` 1 or more times for the build to begin. 

Done!

## CONGRATULATIONS! 

Congratulations! You've just built your own GSP using libxayagame. You can now proceed on to the [Hello World in C++ tutorial](Hello-World-C--) where we'll put libxayagame to good use! 

## Building Lite Mode support files

Run this command to get and run the script that will build lite mode libraries for you.

	curl -o ./buildLiteMode.sh https://raw.githubusercontent.com/xaya/XAYA_tutorial_code/master/libxayagame/Compile-scripts/buildLiteMode.sh; ./buildLiteMode.sh

## Update libxayagame

We update libxayagame periodically. If you wish to update your build, enter the following into the same MSYS2 MingGW 64-bit terminal that you used above. 

	cd ~/libxayagame
	git pull
	make clean
	./autogen.sh
	./configure
	make -j2
	make install

You're now up-to-date with the latest version!


