import { ImageResponse } from "next/og"

export const runtime = "edge"

export const size = {
  width: 180,
  height: 180,
}

export const contentType = "image/png"

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a1628",
          borderRadius: 37,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Antenna */}
          <div
            style={{
              width: 5,
              height: 20,
              background: "#22d3ee",
              borderRadius: 3,
            }}
          />
          <div
            style={{
              width: 16,
              height: 16,
              background: "#22d3ee",
              borderRadius: 8,
              marginBottom: 8,
            }}
          />
          {/* Head */}
          <div
            style={{
              width: 90,
              height: 78,
              background: "#f97316",
              borderRadius: 16,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: 10,
            }}
          >
            {/* Face Screen */}
            <div
              style={{
                width: 60,
                height: 50,
                background: "#0f2847",
                borderRadius: 8,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
              }}
            >
              {/* Eyes */}
              <div
                style={{
                  display: "flex",
                  gap: 16,
                }}
              >
                <div
                  style={{
                    width: 16,
                    height: 20,
                    background: "#22d3ee",
                    borderRadius: 8,
                  }}
                />
                <div
                  style={{
                    width: 16,
                    height: 20,
                    background: "#22d3ee",
                    borderRadius: 8,
                  }}
                />
              </div>
              {/* Smile */}
              <div
                style={{
                  width: 30,
                  height: 8,
                  borderBottom: "4px solid #22d3ee",
                  borderRadius: "0 0 15px 15px",
                }}
              />
            </div>
          </div>
          {/* Body */}
          <div
            style={{
              width: 70,
              height: 25,
              background: "#ea580c",
              borderRadius: 8,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginTop: 0,
            }}
          >
            {/* Status lights */}
            <div
              style={{
                display: "flex",
                gap: 12,
              }}
            >
              <div
                style={{
                  width: 7,
                  height: 7,
                  background: "#22d3ee",
                  borderRadius: 4,
                }}
              />
              <div
                style={{
                  width: 7,
                  height: 7,
                  background: "#f97316",
                  borderRadius: 4,
                }}
              />
              <div
                style={{
                  width: 7,
                  height: 7,
                  background: "#22d3ee",
                  borderRadius: 4,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  )
}
