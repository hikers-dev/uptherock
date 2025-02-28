# Add project specific ProGuard rules here.
# By default, the flags in this file are appended to flags specified
# in /usr/local/Cellar/android-sdk/24.3.3/tools/proguard/proguard-android.txt
# You can edit the include path and order by changing the proguardFiles
# directive in build.gradle.
#
# For more details, see
#   http://developer.android.com/guide/developing/tools/proguard.html

# Add any project specific keep options here:
# 백그라운드 실행 관련 라이브러리 유지
-keep class com.transistorsoft.** { *; }
-keep class com.marianhello.** { *; }
-keep class com.google.android.gms.location.** { *; }

# react-native-background-actions 관련
-keep class com.asterinet.react.bgactions.** { *; }

# 위치 정보 관련 라이브러리
-keep class com.facebook.react.modules.location.** { *; }
-keep class com.google.android.gms.** { *; }
-keep class com.android.location.provider.** { *; }

# 네이티브 모듈 관련 (필수)
-keep class com.facebook.react.bridge.** { *; }
-keep class com.facebook.react.modules.** { *; }

# JSON 변환 관련 (Gson)
-keepattributes *Annotation*
-keep class sun.misc.Unsafe { *; }

# Parcel 관련 (데이터 직렬화 방지)
-keep class android.os.Parcelable { *; }
-keep class android.os.Parcel { *; }

# Thread 관련 (백그라운드 작업 보호)
-keep class java.util.concurrent.** { *; }