package com.rnbasesetup

import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod

class GoogleMapsConfigModule(reactContext: ReactApplicationContext) :
  ReactContextBaseJavaModule(reactContext) {

  override fun getName(): String = "GoogleMapsConfig"

  @ReactMethod
  fun getApiKey(promise: Promise) {
    promise.resolve(BuildConfig.GOOGLE_MAPS_API_KEY)
  }
}
