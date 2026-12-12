"use client"

import { useState } from "react"

import { AppHeader } from "@/components/app-header"
import { AppNav } from "@/components/app-nav"
import type { ReportTab, Screen } from "@/components/app-types"
import { GuideScreen } from "@/components/guide-screen"
import { HomeScreen } from "@/components/home-screen"
import { ReportScreen } from "@/components/report-screen"

export function AppShell() {
  const [screen, setScreen] = useState<Screen>("report")
  const [tab, setTab] = useState<ReportTab>("summary")

  function openReport() {
    setTab("summary")
    setScreen("report")
  }

  return (
    <div className="app-stage">
      <div className="app-column">
        <AppHeader
          screen={screen}
          tab={tab}
          onHome={() => setScreen("home")}
          onBack={openReport}
        />
        {screen === "report" ? <ReportScreen tab={tab} onTab={setTab} /> : null}
        {screen === "home" ? (
          <div className="app-scroll">
            <HomeScreen onOpenReport={openReport} />
          </div>
        ) : null}
        {screen === "guide" ? (
          <div className="app-scroll">
            <GuideScreen />
          </div>
        ) : null}
        <AppNav screen={screen} onNavigate={setScreen} />
      </div>
    </div>
  )
}
